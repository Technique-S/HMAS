# Fail-Safe / Rollback Guide

Use this file to undo the UI changes (landing page + auth redesign, and any
later Three.js drone scene work) if errors occur or you're unhappy with the
result. **Nothing in this guide pushes to GitHub** — everything is local git
and/or manual file restore.

---

## 1. What changed / files involved

| File | Status | Notes |
|---|---|---|
| `frontend/src/Landing.jsx` | NEW | The ai-studio landing hero page |
| `frontend/src/Landing.css` | NEW | Styles for the landing page |
| `frontend/public/video-background-remover.webm` | NEW | Hero background video (copied in) |
| `frontend/src/DroneScene.jsx` | NEW (if drone added) | 3D drone + shadow (Three.js) |
| `frontend/index.html` | MODIFIED | Title, fonts, Font Awesome links |
| `frontend/src/App.jsx` | MODIFIED | Routing: `/` landing, `/home` dashboard |
| `frontend/src/Login.jsx` | MODIFIED | Restyled to ai-studio palette |
| `frontend/src/Register.jsx` | MODIFIED | Restyled to ai-studio palette |
| `frontend/src/components/Button.jsx` | MODIFIED | White pill button |
| `frontend/src/index.css` | MODIFIED | Auth card / glow / motion styles |
| `frontend/package.json` + lock | MODIFIED (if drone added) | `three` dependency |

---

## 2. Full restore from git snapshot (recommended)

A snapshot of the working tree (captured just before the drone work) exists as
an immutable git object. It restores **everything** in section 1 to the state
it was in at snapshot time.

**Snapshot commit:** `69bf43b3c68f9c16dfae200f81fc21d3c09800aa`

> Note: this snapshot ALREADY includes the landing + auth redesign. It is the
> "good" baseline you wanted to keep. It only removes later drone work.

### Restore procedure

```powershell
# 1. Stop the dev server if running
Stop-Process -Name node -ErrorAction SilentlyContinue

# 2. Check what you have (read-only, no changes)
git status

# 3. Restore the snapshot into the working tree.
#    This OVERWRITES any uncommitted drone-related edits in the listed files.
git stash apply <69bfb43b3e6f98ea1cd…>
```

> The exact command to re-create the snapshot is:
>
> ```powershell
> git stash create "pre-drone-scene snapshot"
> ```
>
> It writes a commit and prints its hash without touching your work. To apply,
> use `git stash apply <hash>` (or `git stash branch restore-branch <hash>` to
> apply it on a fresh branch, keeping `main` untouched during testing).

If you instead prefer to throw away drone changes **and keep the committed
history** (recommended on `main` when you had committed prior work):

```powershell
git checkout -- frontend/src/Landing.jsx frontend/src/Landing.css
git checkout -- frontend/src/App.jsx frontend/src/Login.jsx
git checkout -- frontend/src/Register.jsx frontend/src/components/Button.jsx
git checkout -- frontend/index.html frontend/src/index.css
Remove-Item "frontend/src/DroneScene.jsx" -ErrorAction SilentlyContinue
Remove-Item "frontend/public/video-background-remover.webm" -ErrorAction SilentlyContinue
git restore --staged .
```

---

## 3. Manual file-level rollbacks (single-file fixes)

If only one thing looks wrong, restore just that file:

- **Revert only the drone 3D scene:** delete `frontend/src/DroneScene.jsx`,
  remove its import + section from `frontend/src/Landing.jsx`, remove the
  `three` line from `frontend/package.json`, then re-run `npm install`.
- **Revert the layout change:** `git checkout -- frontend/src/Landing.css`
  and remove the added section from `frontend/src/Landing.jsx`.
- **Revert the button color:** `git checkout -- frontend/src/components/Button.jsx`.
- **Revert only the auth palette:** `git checkout -- frontend/src/Login.jsx frontend/src/Register.jsx`.

> `git checkout -- <file>` restores a file to the last **committed** version.
> If a file existed only as an uncommitted edit, use the snapshot in section 2
> instead.

---

## 4. Verification after a rollback

```powershell
cd frontend
npm install          # only if you changed package.json
npm run build
npm run lint
npm run dev          # open http://localhost:5173/ and check / , /login , /register
```

Known pre-existing lint warnings (not caused by this work): unused `React`
imports and constant-binary-expression warnings in
`frontend/src/Dashboard/{Dashboard,Livestream}.jsx` and `Home.jsx`.

---

## 5. Restore from git history (if a commit was made)

```powershell
# Undo the last commit but KEEP its changes in the working tree (soft reset)
git reset --soft HEAD~1

# Or fully discard the last commit's changes
git reset --hard HEAD~1
```

**No `git push` has been run for this work.** You can safely commit, branch, and
revert locally at any time.