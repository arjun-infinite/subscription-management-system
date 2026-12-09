# Brightloop — Git and GitHub Workflow

## 1. Main Branch

`main` is the shared stable branch. Do not commit directly to `main`; work on
feature branches and open Pull Requests.

## 2. Branch Naming

```text
feat/<scope>-<short-description>
fix/<scope>-<short-description>
docs/<short-description>
```

Examples:

```text
feat/foundation-design-system
feat/arjun-invoice-generation
fix/payment-balance
docs/ui-guidelines
```

## 3. Starting Work

```bash
git switch main
git pull origin main
git switch -c feat/<scope>-<description>
```

## 4. Commit Messages

Use conventional commits: `type(scope): short description`.

Allowed types: `feat`, `fix`, `ui`, `refactor`, `test`, `docs`, `chore`.

Examples:

```bash
git commit -m "feat(shell): add light application shell"
git commit -m "ui(theme): introduce indigo accent tokens"
git commit -m "docs(project): document architecture"
```

## 5. Push

```bash
git add .
git commit -m "feat(scope): describe your change"
git push -u origin <branch-name>
```

## 6. Pull Requests

Open a PR from the feature branch into `main`. Include a summary, tests
performed, screenshots for UI changes, and any environment or database changes.

## 7. Before Opening a PR

Run:

```bash
npm run lint
npm run build
```

## Golden Rule

Keep PRs small, focused and easy to review.
