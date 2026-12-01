# Exercise 1: Individual version control

In this exercise you create a small research project and record two versions of it. Type the commands in **Git Bash** on Windows, or in **Terminal** on macOS and Linux.

## 1. Create a repository

```bash
mkdir -p ~/Repositories
cd ~/Repositories
mkdir my-research
cd my-research
git init
```

These commands create a `Repositories` folder in your home directory, create a project folder called `my-research` inside it, and turn that folder into a Git repository. Git confirms this with the message `Initialized empty Git repository`.

## 2. Create a file and check the status

```bash
echo "My research project" > README.md
git status
```

The first command creates a file called `README.md`. The second asks Git what it currently sees. You will find `README.md` listed under **Untracked files**: the file exists in your working directory, but Git is not keeping track of it yet.

## 3. Stage and commit the file

```bash
git add README.md
git commit -m "Initialize research project"
```

`git add` places the file in the staging area, and `git commit` records it in the repository as your first commit. The text after `-m` is the commit message.

> If you forget `-m` and a text editor opens, type `:q!` and press Enter to close it, then run the command again with a message.

## 4. Change the file and inspect the change

```bash
echo "Research question: How does temperature affect growth?" >> README.md
git diff
```

The `>>` adds a new line to the end of the file. `git diff` shows what has changed since your last commit: the new line appears with a `+` in front of it. If the prompt does not come back, press `q`.

## 5. Commit again and view the history

```bash
git add README.md
git commit -m "Add research question"
git log --oneline
```

You stage and commit the change just like before. `git log --oneline` then shows your two commits, with the most recent one at the top:

```text
226ac81 Add research question
a9d0244 Initialize research project
```

The codes at the start of each line will be different on your computer, because every commit gets its own unique identifier.

> **Remember:** editing a file does not create a new version. A version is only recorded when you stage your changes with `git add` and commit them with `git commit`.

---

[Back to the tutorial](../TUTORIAL.md#branches)
