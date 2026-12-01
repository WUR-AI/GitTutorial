# Exercise 3: Collaboration

A mystery artwork is waiting to be revealed. You have received your own **number** and **code**. In this exercise, everyone adds their code to the same file in our shared GitHub repository. Once enough codes have been collected, the artwork can be unlocked.

In the examples below, the number is `07`. Replace it with your own number wherever you see it.

## 1. Clone the shared repository

```bash
cd ~/Repositories
git clone https://github.com/WUR-AI/GitTutorial.git
cd GitTutorial
git config pull.rebase false
```

`git clone` copies the shared repository from GitHub to a new `GitTutorial` folder on your computer, next to your `my-research` folder. The last command tells Git that, in this repository, `git pull` should combine your changes with those of others by merging them.

## 2. Add your code

Open the file `shares.txt` in the text editor nano:

```bash
nano shares.txt
```

Use the arrow keys to go to the line with **your own number**. Replace the `...` on that line with **the code you received**. For example, if your number is `07`, the line then looks like this:

```text
07: 3f9a0c41d27be85e6a11f0c93d4e72b8
```

This code is only an example. Use your own code, otherwise the artwork cannot be unlocked.

To paste the code, use **Shift+Insert** in Git Bash, **Cmd+V** on macOS or **Ctrl+Shift+V** on Linux. Leave all other lines as they are. Save the file with **Ctrl+O** followed by **Enter**, and close nano with **Ctrl+X**.

## 3. Commit your change

```bash
git add shares.txt
git commit -m "Add code 07"
```

Your code is now recorded in your local repository, but nobody else can see it yet.

## 4. Synchronize and push

```bash
git pull --no-edit
git push
```

While you were working, others may have pushed their codes. `git pull` retrieves their commits and combines them with yours, and `--no-edit` tells Git to accept the standard message for this combination without opening an editor. `git push` then sends your commit to GitHub.

If someone pushes just before you, your push is rejected with a message like this:

```text
 ! [rejected]        main -> main (fetch first)
error: failed to push some refs to 'https://github.com/WUR-AI/GitTutorial.git'
```

This is not a mistake on your part: GitHub simply has new commits that you don't have yet. Run `git pull --no-edit` and `git push` again until your push succeeds.

## 5. Resolve a conflict (only if Git reports one)

If someone on a line next to yours added their code at the same time as you, Git cannot decide on its own how to combine the two changes. `git pull` then stops with this message:

```text
CONFLICT (content): Merge conflict in shares.txt
Automatic merge failed; fix conflicts and then commit the result.
```

Open the file again with `nano shares.txt`. Git has marked both versions of the lines around yours:

```text
<<<<<<< HEAD
07: 3f9a0c41d27be85e6a11f0c93d4e72b8
08: ...
=======
07: ...
08: 9b2e44c0a1f7d3856c0e2b9a4f17d6e3
>>>>>>> c146de690ac820d71baef9e2a2c1e3b4d6ea716f
```

The part above `=======` is your version, and the part below it is the version on GitHub. Edit this section so that every line keeps its code, whichever version it comes from, and delete the three marker lines. The marked section can be longer if more people around you have added their codes. In this example, the result is:

```text
07: 3f9a0c41d27be85e6a11f0c93d4e72b8
08: 9b2e44c0a1f7d3856c0e2b9a4f17d6e3
```

Save and close nano, then record the result and push it:

```bash
git add shares.txt
git commit -m "Resolve conflict"
git push
```

If this push is rejected, go back to step 4.

## 6. Reveal the artwork

Open the reveal page in your browser:

```bash
start reveal.html      # Windows
open reveal.html       # macOS
xdg-open reveal.html   # Linux
```

Click **Choose shares.txt** and select the `shares.txt` file in your `GitTutorial` folder. The page shows which codes it has found. If there are not enough codes yet, run `git pull --no-edit` to retrieve the latest ones and choose the file again. Once enough people have contributed, the artwork appears.

## 7. Look at the shared history

```bash
git log --oneline
```

The history now contains your own commit, the commits of others, and the merge commits that `git pull` created to combine them.

> **Remember:** before you push, always retrieve the latest changes with `git pull`. A rejected push or a conflict is a normal part of working together, not an error in your work.

---

[Back to the tutorial](../TUTORIAL.md#recap)
