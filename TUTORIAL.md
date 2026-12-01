# Let's Git Together

In this tutorial you will first use Git to keep track of your own project, and then use GitHub to work on one shared project together with others.

Please make sure you have completed [PREPARATION.md](PREPARATION.md) before the tutorial starts.

1. [Why Git?](#why-git)
2. [Git fundamentals](#git-fundamentals)
3. [Exercise 1: Individual version control](exercises/exercise-1.md)
4. [Branches](#branches)
5. [Exercise 2: Branches](exercises/exercise-2.md)
6. [GitHub and collaboration](#github-and-collaboration)
7. [Exercise 3: Collaboration](exercises/exercise-3.md)
8. [Recap](#recap)

## Why Git?

Many research projects end up with a folder like this:

```text
analysis.py
analysis_final.py
analysis_final_v2.py
analysis_final_really_final.py
```

This works for a while, but it quickly becomes hard to manage. As the project evolves, it is no longer clear which file produced which result. Reproducing an analysis from a few months ago means guessing which version you used. And when something breaks, it is hard to go back to the last version that worked, or to remember why a change was made in the first place.

It gets even more complicated when several people work on the same analysis. Each person keeps their own copies with their own naming, such as `analysis_final_anna.py` or `analysis_v2_edited_by_tom.py`, and sends them around by email or shared drives. Soon nobody knows which version is the latest, whose changes have been included, or how to combine two people's improvements without losing work.

Git solves this by keeping a structured history of your project. You keep a single `analysis.py`, and every change you record is stored with a date, an author and a short message explaining what changed and why.

## Git fundamentals

Git works with three areas:

- The **working directory** contains the files you are editing.
- The **staging area** holds the changes you have selected for your next commit.
- The **repository** stores the recorded history of all your commits.

```mermaid
flowchart LR
    W[Working directory] -- git add --> S[Staging area] -- git commit --> R[Repository]
```

A **commit** is a recorded snapshot of your project, together with a message that describes the change. You decide when to make a commit and which changes it includes.

## Exercise 1: Individual version control

Now it's your turn. In this exercise you create your own repository, make two commits and look at the history you recorded.

**Open [exercises/exercise-1.md](exercises/exercise-1.md) and follow the steps.**

## Branches

The commits in a repository form a timeline, called a **branch**. Every repository starts with one branch, called `main`. You can create a new branch to try out an idea, such as a different statistical model, without changing the work on `main`. If the idea works, you merge the branch back into `main`. If it doesn't, you simply leave the branch behind.

```mermaid
gitGraph
    commit id: "Load data"
    commit id: "Clean data"
    branch new-model
    commit id: "Try a new model"
    commit id: "Tune the model"
    checkout main
    commit id: "Fix a typo"
    merge new-model
```

## Exercise 2: Branches

In this exercise you create a branch in your `my-research` repository, commit an idea on it, and merge it back into `main`.

**Open [exercises/exercise-2.md](exercises/exercise-2.md) and follow the steps.**

## GitHub and collaboration

Git is the tool on your computer that records the history of a project. **GitHub** is a website that hosts Git repositories online, so that you can share them with other people.

The repository on your computer is called a **local** repository. The shared copy on GitHub is called a **remote** repository. A few commands connect the two:

| Command | What it does |
|---|---|
| `git init` | Creates a new, empty local repository. |
| `git clone` | Copies an existing remote repository to your computer. |
| `git push` | Sends your local commits to the remote repository. |
| `git pull` | Retrieves new commits from the remote repository and adds them to your local copy. |

Each contributor works in their own local repository and uses `push` and `pull` to stay in sync with the shared repository:

```mermaid
flowchart TB
    G[(Shared repository on GitHub)]
    A[Student A] <-- push / pull --> G
    B[Student B] <-- push / pull --> G
    C[Student C] <-- push / pull --> G
```

### When changes overlap

When several people push to the same repository, two things can happen.

If someone else has pushed since your last pull, GitHub **rejects** your push, because the shared repository contains commits that you don't have yet. You then run `git pull` to retrieve those commits and combine them with yours, and push again.

If you and someone else have changed the same lines, or lines right next to each other, Git cannot combine the changes on its own. This is called a **merge conflict**. Git marks both versions in the file:

```text
<<<<<<< HEAD
Research question: How does temperature affect growth?
=======
Research question: How does light affect growth?
>>>>>>> 4f2c8e1
```

The part above `=======` is your version, and the part below it is the other version. To resolve the conflict, you edit the file so that it contains the text you want to keep, delete the three marker lines, and record the result with `git add` and `git commit`.

## Exercise 3: Collaboration

In this exercise everyone adds a code to one shared file on GitHub. Together, the codes unlock a mystery artwork. Along the way, you will probably run into a rejected push or a merge conflict, and resolve it.

**Open [exercises/exercise-3.md](exercises/exercise-3.md) and follow the steps.**

## Recap

Today you have used the basic Git workflow:

**Edit → Stage → Commit → Synchronize → Push**

When you work on your own, you edit your files, stage the changes you want to record, and commit them. When you work with others, you also synchronize with the shared repository and then push your commits so that everyone can see them.

```mermaid
flowchart LR
    E[Edit files] --> A[git add] --> C[git commit] --> P[git pull] --> U[git push]
```

| Step | What you do | Command |
|---|---|---|
| Edit | Change files in your working directory | your editor, or `echo` |
| Stage | Select the changes for your next commit | `git add <file>` |
| Commit | Record the staged changes with a message | `git commit -m "message"` |
| Synchronize | Retrieve new commits from the shared repository and combine them with yours | `git pull` |
| Push | Send your commits to the shared repository | `git push` |

All commands from today are listed in the [cheat sheet](CHEATSHEET.md), so you can keep using them after the tutorial.

Good topics to explore next are pull requests and the `.gitignore` file.

Keep in mind that Git remembers everything you commit, even if you delete it later. Avoid committing passwords or other credentials, sensitive research data and large datasets.

Thanks for reading!
