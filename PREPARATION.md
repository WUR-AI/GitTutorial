# Let's Git Together: Preparation

There is no time for installation or account setup during the tutorial, so please complete the steps below beforehand. They take about 15 minutes.

## 1. Install Git

- **Windows:** download and install [Git for Windows](https://git-scm.com/downloads/win), keeping the default options. Afterwards, open **Git Bash** from the Start menu and use it for all tutorial commands. You do not need to install WSL.
- **macOS:** open **Terminal** and run `git --version`. If Git is not installed yet, macOS will offer to install the Command Line Developer Tools, which include Git.
- **Linux:** install Git with your package manager, for example `sudo apt install git` or `sudo dnf install git`, and use your usual terminal.

You can check that Git works by running:

```bash
git --version
```

## 2. Configure Git

Tell Git who you are, and make sure new repositories use `main` as the name of their default branch:

```bash
git config --global user.name "Your Name"
git config --global user.email "your-email@example.com"
git config --global init.defaultBranch main
```

Git attaches your name and email address to every commit you make.

## 3. Create a GitHub account

If you do not have a GitHub account yet, [sign up for a free account](https://github.com/signup).

## 4. Set up GitHub sign-in

Git needs to sign in to GitHub before it can upload your work. Choose one of the following options.

**Git Credential Manager** is included with Git for Windows, so Windows users don't need to do anything now. The first time Git needs to sign in, a browser window opens where you log in to GitHub.

**GitHub CLI** is a good option on macOS and Linux. After [installing it](https://cli.github.com), run:

```bash
gh auth login
gh auth setup-git
```

When `gh auth login` asks, choose GitHub.com, HTTPS and login with a web browser. The second command is required, because it lets Git use the login you just created.

Note that anyone can download (clone) the public tutorial repository, but only invited collaborators can upload (push) to it. You will receive that invitation in step 6.

## 5. Send your GitHub username

Send your GitHub username by email to the instructor, Ron ([ron.vanbree@wur.nl](mailto:ron.vanbree@wur.nl)), so that you can be invited to the tutorial repository.

## 6. Accept the invitation (will come later)

Some time after you have sent your username, you will receive an invitation to the **WUR-AI/GitTutorial** repository. You can continue with step 7 in the meantime. Once the invitation arrives, accept it through the email from GitHub, or by visiting <https://github.com/WUR-AI/GitTutorial/invitations> while logged in.

## 7. Verify your setup

Run the following commands to check your configuration and your connection to GitHub. They only read information and do not change anything in the repository.

```bash
git config --global user.name
git config --global user.email
git ls-remote https://github.com/WUR-AI/GitTutorial.git
```

The first two commands should print your name and email address. The last command should print a few lines ending in `HEAD` and `refs/heads/main`. If a browser window opens, sign in to GitHub. If you use the GitHub CLI, you can also run `gh auth status` to confirm that you are logged in.

If everything works, you are ready for the tutorial.
