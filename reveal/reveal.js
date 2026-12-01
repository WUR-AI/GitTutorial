// Let's Git Together: reveal the mystery artwork from the codes in shares.txt.
// Everything happens in the browser; nothing is uploaded or saved.

"use strict";

// --- Shamir's secret sharing over GF(2^128) -------------------------------
// A port of Crypto.Protocol.SecretSharing.Shamir.combine from pycryptodome,
// which prepare_session.py uses to create the codes.

const IRREDUCIBLE = (1n << 128n) | 0x87n; // x^128 + x^7 + x^2 + x + 1

function gfMultiply(a, b) {
  let result = 0n;
  while (b > 0n) {
    if (b & 1n) result ^= a;
    a <<= 1n;
    if (a >> 128n) a ^= IRREDUCIBLE;
    b >>= 1n;
  }
  return result;
}

function gfInverse(a) {
  // a^(2^128 - 2) is the inverse of a in GF(2^128).
  let result = 1n;
  let base = a;
  let exponent = (1n << 128n) - 2n;
  while (exponent > 0n) {
    if (exponent & 1n) result = gfMultiply(result, base);
    base = gfMultiply(base, base);
    exponent >>= 1n;
  }
  return result;
}

// shares: array of [index, code as hex string]. Returns the key as 16 bytes.
function combineShares(shares) {
  const points = shares.map(([index, code]) => [BigInt(index), BigInt("0x" + code)]);
  let secret = 0n;
  for (let j = 0; j < points.length; j++) {
    const [xj, yj] = points[j];
    let numerator = 1n;
    let denominator = 1n;
    for (let m = 0; m < points.length; m++) {
      if (m === j) continue;
      const xm = points[m][0];
      numerator = gfMultiply(numerator, xm);
      denominator = gfMultiply(denominator, xj ^ xm);
    }
    secret ^= gfMultiply(gfMultiply(yj, numerator), gfInverse(denominator));
  }
  const bytes = new Uint8Array(16);
  for (let i = 15; i >= 0; i--) {
    bytes[i] = Number(secret & 0xffn);
    secret >>= 8n;
  }
  return bytes;
}

// --- Reading shares.txt ----------------------------------------------------

function base64ToBytes(text) {
  const binary = atob(text);
  return Uint8Array.from(binary, (c) => c.charCodeAt(0));
}

async function sha256Hex(text) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

// Returns the status of every line number ("valid", "invalid" or "empty"),
// the valid codes, and whether the file still contains conflict markers.
async function checkShares(text, session) {
  const rank = { empty: 0, invalid: 1, valid: 2 };
  const status = {};
  const codes = {};
  let conflict = false;

  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (/^(<{7}|={7}|>{7})/.test(line)) {
      conflict = true;
      continue;
    }
    const match = line.match(/^(\d{1,2})\s*:\s*(.*)$/);
    if (!match) continue;
    const number = match[1].padStart(2, "0");
    if (!(number in session.hashes)) continue;

    const value = match[2].trim().toLowerCase();
    let lineStatus = "empty";
    if (value !== "..." && value !== "") {
      const expected = session.hashes[number];
      const actual = await sha256Hex(`${session.session_id}:${Number(number)}:${value}`);
      lineStatus = /^[0-9a-f]{32}$/.test(value) && actual === expected ? "valid" : "invalid";
    }
    if (!(number in status) || rank[lineStatus] > rank[status[number]]) {
      status[number] = lineStatus;
      if (lineStatus === "valid") codes[number] = value;
    }
  }

  const valid = Object.entries(codes).map(([number, code]) => [Number(number), code]);
  return { status, valid, conflict };
}

// Rebuilds the key from the first `threshold` valid codes and decrypts the artwork.
async function decryptArtwork(valid, session) {
  const key = combineShares(valid.slice(0, session.threshold));
  const cryptoKey = await crypto.subtle.importKey("raw", key, "AES-GCM", false, ["decrypt"]);
  const plain = await crypto.subtle.decrypt(
    {
      name: "AES-GCM",
      iv: base64ToBytes(session.nonce),
      additionalData: new TextEncoder().encode(session.session_id),
    },
    cryptoKey,
    base64ToBytes(session.ciphertext),
  );
  return new Uint8Array(plain);
}

// --- Page ------------------------------------------------------------------

function setupPage(session) {
  const input = document.getElementById("file");
  const summary = document.getElementById("summary");
  const grid = document.getElementById("grid");
  const mystery = document.getElementById("mystery");
  const artwork = document.getElementById("artwork");

  function drawGrid(status) {
    grid.replaceChildren();
    for (const number of Object.keys(session.hashes).sort()) {
      const state = status[number] || "empty";
      const tile = document.createElement("li");
      tile.className = `tile ${state}`;
      const symbol = { valid: "✓", invalid: "✗", empty: "" }[state];
      tile.textContent = `${number} ${symbol}`.trim();
      tile.title = { valid: "Valid code", invalid: "Code is not valid", empty: "No code yet" }[state];
      grid.append(tile);
    }
  }

  async function handle(file) {
    if (!file) return;
    const text = await file.text();
    const { status, valid, conflict } = await checkShares(text, session);
    drawGrid(status);

    const messages = [];
    if (conflict) {
      messages.push(
        "Your file still contains conflict markers (<<<<<<<, ======= or >>>>>>>). " +
        "Resolve the conflict first, then choose the file again.",
      );
    }
    const invalid = Object.keys(status).filter((n) => status[n] === "invalid");
    if (invalid.length) {
      messages.push(
        invalid.length === 1
          ? `The code on line ${invalid[0]} is not valid.`
          : `The codes on lines ${invalid.join(", ")} are not valid.`,
      );
    }

    if (valid.length < session.threshold) {
      messages.unshift(
        `${valid.length} of the ${session.threshold} codes needed are in your file. ` +
        "Run git pull to get the latest codes, then choose the file again.",
      );
      summary.textContent = messages.join(" ");
      return;
    }

    try {
      const image = await decryptArtwork(valid, session);
      artwork.querySelector("img").src = URL.createObjectURL(
        new Blob([image], { type: session.image_type }),
      );
      mystery.hidden = true;
      artwork.hidden = false;
      messages.unshift(`${valid.length} codes found. That's enough to reveal the artwork!`);
    } catch (error) {
      messages.unshift("The artwork could not be decrypted. Please tell the instructor.");
    }
    summary.textContent = messages.join(" ");
  }

  input.addEventListener("change", () => handle(input.files[0]));
  document.addEventListener("dragover", (event) => event.preventDefault());
  document.addEventListener("drop", (event) => {
    event.preventDefault();
    handle(event.dataTransfer.files[0]);
  });
  drawGrid({});
}

if (typeof module !== "undefined") {
  module.exports = { combineShares, checkShares, decryptArtwork };
} else if (typeof SESSION !== "undefined") {
  setupPage(SESSION);
}
