---
name: changelog
description: Create or update CHANGELOG.md in the project root from git commits, grouped under date headings. Run manually with /changelog before merging a branch.
disable-model-invocation: true
---

# Changelog

Update `CHANGELOG.md` so a reader can see what changed in the project and when.

Work from the project root: the folder that contains `.claude/` and `package.json`. It may be a subfolder of the git repository, so keep the `-- .` in the commands below. It limits the history to this project.

## 1. Find the commits to add

Check for uncommitted work first with `git status --short -- .`. The changelog is built from commits, so if anything other than `CHANGELOG.md` is uncommitted, continue but tell the user it is not included.

**If `CHANGELOG.md` does not exist,** use the full project history:

```sh
git log --no-merges --date=short --format='%h %ad %s%n%b' -- .
```

**If it exists,** find the last commit that changed it:

```sh
git log -1 --format=%h -- CHANGELOG.md
```

Then list only the commits after that one, replacing `<commit>` with the result:

```sh
git log --no-merges --date=short --format='%h %ad %s%n%b' <commit>..HEAD -- .
```

If the first command prints nothing, the file has never been committed, so use the full project history instead.

Do not select commits by the newest date heading. More work often lands on a date that already has a heading, and it would be missed.

If there are no new commits, say that the changelog is up to date and stop.

## 2. Write the bullets

- Describe the result for someone using or working on the project, in one short line. Start with a verb, such as Add, Change, Fix, or Remove.
- Use the commit message as the source. If it is unclear, read the change with `git show <commit>`. Do not guess.
- Combine commits that make up one change. Split a commit that contains several unrelated changes.
- Leave out commits that only update the changelog, and anything an existing bullet already covers.

## 3. Update the file

Use this format:

```markdown
# Changelog

## 2026-01-15

- Add a page for each agent
- Fix the heading size on phones

## 2026-01-14

- Add the home page
```

- Put each bullet under its commit's date, written `YYYY-MM-DD`, with the newest date first.
- If the date already has a heading, add the new bullets to the top of that section. Never repeat a heading.
- Leave existing bullets as they are, because the user may have edited them.

## 4. Report

Show the user the bullets you added and mention any uncommitted work that was left out. Do not commit or merge. The user reviews the changelog, then commits it on the branch before merging.
