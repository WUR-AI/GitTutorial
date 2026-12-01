# Exercise 2: Branches

In this exercise you try out an idea on a separate branch in your `my-research` repository, without changing your work on `main`, and then merge it back. Make sure you are still in the `my-research` folder from Exercise 1.

## 1. Create a branch

```bash
git switch -c new-idea
git branch
```

`git switch -c` creates a new branch called `new-idea` and moves you onto it. `git branch` lists all branches and marks the one you are on with `*`:

```text
  main
* new-idea
```

## 2. Commit on the new branch

```bash
echo "Method: grow plants at three temperatures" >> README.md
git add README.md
git commit -m "Describe method"
```

This commit is recorded on `new-idea` only. The `main` branch doesn't contain it yet.

## 3. Go back to main

```bash
git switch main
git branch
cat README.md
```

The `*` is now in front of `main`. `cat` shows the contents of `README.md`: the method line has disappeared, because it was only committed on the `new-idea` branch.

## 4. Merge the branch

```bash
git merge new-idea
git log --oneline
```

`git merge` brings the commits from `new-idea` into `main`. The history now contains all three commits, including the one you made on the branch:

```text
6482e81 Describe method
226ac81 Add research question
a9d0244 Initialize research project
```

> **Remember:** a branch lets you work on an idea without affecting `main`. When the idea is ready, you merge it back.

---

[Back to the tutorial](../TUTORIAL.md#github-and-collaboration)
