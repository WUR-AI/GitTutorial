# Let's Git Together: Cheat sheet

A short reference to the commands used in the tutorial.

## Git commands

| Command | Purpose | Example |
|---|---|---|
| `git init` | Create a repository | `git init` |
| `git status` | Inspect the current repository state | `git status` |
| `git add` | Stage changes | `git add analysis.py` |
| `git commit` | Record staged changes | `git commit -m "Fix unit conversion"` |
| `git diff` | Inspect changes | `git diff` |
| `git log` | Inspect commit history | `git log --oneline` |
| `git branch` | List branches and show the current one | `git branch` |
| `git switch -c` | Create a branch and move to it | `git switch -c new-idea` |
| `git switch` | Move to an existing branch | `git switch main` |
| `git merge` | Combine a branch into the current branch | `git merge new-idea` |
| `git clone` | Copy a remote repository | `git clone https://github.com/WUR-AI/GitTutorial.git` |
| `git config pull.rebase false` | Make `git pull` combine changes by merging, in this repository | `git config pull.rebase false` |
| `git push` | Send local commits | `git push` |
| `git pull` | Retrieve and integrate remote changes | `git pull` |
| `git pull --no-edit` | Retrieve and integrate remote changes, without opening an editor for the merge message | `git pull --no-edit` |

## Resolving a merge conflict

When Git reports a merge conflict, open the file it names. Git has marked both versions of the conflicting lines: your version between `<<<<<<<` and `=======`, and the other version between `=======` and `>>>>>>>`. Edit the file so that it contains the text you want to keep, delete the three marker lines, and then record the result:

```bash
git add shares.txt
git commit -m "Resolve conflict"
git push
```

## Terminal commands

These general commands are used in the tutorial to move between folders and work with files. They work the same way in Git Bash, macOS Terminal and Linux terminals.

| Command | Purpose | Example |
|---|---|---|
| `pwd` | Show the folder you are currently in | `pwd` |
| `ls` | List the files in the current folder | `ls` |
| `cd` | Move into a folder | `cd my-research` |
| `cd ..` | Move up to the parent folder | `cd ..` |
| `mkdir` | Create a new folder | `mkdir my-research` |
| `mkdir -p` | Create a folder, without an error if it already exists | `mkdir -p ~/Repositories` |
| `echo "..." > file` | Write a line of text to a file, replacing its contents | `echo "My research project" > README.md` |
| `echo "..." >> file` | Add a line of text to the end of a file | `echo "Research question: ..." >> README.md` |
| `cat` | Show the contents of a file | `cat README.md` |
| `nano` | Edit a file in the terminal (save with Ctrl+O and Enter, close with Ctrl+X) | `nano shares.txt` |

In these commands, `~` stands for your home folder and `..` for the folder one level up.
