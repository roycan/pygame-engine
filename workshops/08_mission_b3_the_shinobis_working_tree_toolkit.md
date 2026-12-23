# 🌀 RogueEdu — MISSION B-3: The Shinobi's Working-Tree Toolkit

*(Mission B-3 · Optional Bonus · Chūnin Edition · VS Code Scroll · Version C: 40 minutes)*

> **Optional enrichment —** this is a bonus workshop, not a required SG competency.
> Run it any time after the B-2 ILA; it does not count toward rank on its own.

*Inspect your work. Protect your repository. Switch tasks without losing progress.*

![The squad — three shinobi, one mission](3-shinobi-squad.png)

**Name:** ______________________ **Squad:** ______ **My shinobi role:** ______________ **Machine:** ______

**Sensei-prepared before today (you can trust it):** this mission runs on **your squad's
own repository** — the same one you used in B-1, B-2, and the B-2 ILA. It is open in
VS Code, **synchronized with GitHub, clean, and on `main`**, and it already holds
everything you need: **`DEPLOYING.md`** (a repository document you will practice on) and
**`.gitignore`** are original files of this repository — nothing to download, nothing to
install. Today you need **no sign-in and no network** — but this repository *does* have
a GitHub home, and **every cloud, sync, push, and pull control is off-limits for the
whole mission.** B-3 never leaves this machine.

**The mission:** four tools, one workspace — **inspect what changed, ignore what doesn't
belong, change course without losing work, and park unfinished work safely.** The theme,
say it once: **manage your local workspace before your changes become part of shared
history.** And because this repository continues after today: **leave it exactly as you
found it.**

**The map of one change** — you already know it from B-1:

> **Working folder** → *(stage)* → **Staged** → *(commit)* → **Local history** →
> *(push)* → **GitHub (remote)** → *(pull)* → **Teammate's machine**

Today you live **entirely at the first station.** You will not commit once. The stash is
a **drawer beside the working folder** — not a station on the line. It never enters
history, and today nothing leaves this machine either.

---

**Village laws (carried from B-1):**
1. **Predict before you run.** A wrong prediction is information, not failure.
2. **One change at a time.** Then run and observe.
3. After **90 seconds** stuck → raise your hand. That's the rule, not defeat.
4. **Write your evidence. Evidence is your rank.**

**New laws for this mission:**
- **saved ≠ staged ≠ committed ≠ pushed** — four different moments, never collapse them.
  A **stash is a drawer**: it holds your work on *this* machine only, and only you can
  open it again.
- **Nothing leaves this machine.** No commits · no pushes · no pull requests · no merges ·
  no branch work on GitHub. The temporary branch is **local only**, and the remote must
  look **exactly the same** when you finish as it did this morning. A remote existing is
  **not** an invitation — every cloud/sync control stays untouched.
- **Genuine work is sacred.** If your working tree holds real, unfinished project work,
  B-3 does not begin. Nobody stashes, discards, or "cleans up" a shinobi's genuine work
  as *preparation* — that is a stop-and-call-the-sensei moment, every time.
- **Cleanup restores; it never erases.** At the end you return the repository to the
  exact state recorded at the start — and if any change appears you cannot account for,
  **you stop and ask.** This scroll contains no reset, no clean, no "discard all."

**Shell Law — today's exception:** earlier scrolls spoke Git Bash at the ⚖️ marks. This
scroll speaks **VS Code only** — no commands to memorize, no terminal to open. If a
control is not where this scroll says it is, **explore**: Source Control, the Status Bar,
or the Command Palette (`Ctrl+Shift+P`). Menu wording and positions shift slightly
between VS Code versions — match each control by its **meaning** (the description in
this scroll), never by pixel position. Finding the control is part of the mission.

**No chakra check today** — B-3 never runs the game. Your evidence is Source Control
itself: the badges, the lists, and the diff you can read.

**Every file you will touch today (exact paths from your repository root):**
`DEPLOYING.md` (you edit two lines — Phase 5 restores them exactly) · `.gitignore`
(already exists — you *add* to it) · and you will create `scratch.tmp` and
`new_jutsu.py` at the root.

---

## 🥷 Your Squad — keyboard rotates at every mission line

| Shinobi | Duty today |
| --- | --- |
| **Loremaster** | Drives Mission 1, Mission 4a, and Cleanup Turn 1; verifies Mission 2 and 4b |
| **Arena-Master** | Drives Mission 2, Mission 4b, and Cleanup Turn 2; verifies Mission 1 and 3 |
| **Scout** | Drives Mission 3 and Cleanup Turn 3; verifies Mission 4a; records evidence |

![Loremaster](loremaster.png) ![Arena-Master](arena-master.png) ![Scout](scout.png)

**One squad, one machine, one squad repository.** The keyboard **rotates at every mission
line** — the operator drives, the verifier watches the same screen and answers the
predict question, the recorder ticks the evidence. **Do not let one student perform all
the operations.**

**⏱ Timing — Version C (the full three-shinobi run — the normal session):**

| Time | Activity |
| ---: | --- |
| 4 min | Phase 0 — Briefing, laws & the start-state record |
| 6 min | Mission 1 — Read Your Own Scroll (`git diff`) |
| 7 min | Mission 2 — Keep the Village Clean (`.gitignore`) |
| 7 min | Mission 3 — Wrong Branch? Change Course |
| 8 min | Mission 4 — Preserve Unfinished Work (stash) |
| 5 min | Phase 5 — Cleanup: restore the start state |
| 3 min | Phase 6 — Decision drill & evidence |
| **40 min** | **Total** |

**⏱ Version B (compressed, 35 min):** 4 · 5 · 5 · 6 · 8 · 5 · 2 — the briefing,
Mission 4, and the cleanup keep their **full** minutes (safety is not where we save
time); the compression comes from less practice time in Missions 1–3 (5 · 5 · 6
instead of 6 · 7 · 7) and a verbal-only drill. **Run Version C whenever the slot
allows — B exists for a tight afternoon, not as the default.**
**Version A (10 min):** sensei demonstrates Phase 0 + Mission 1 + the cleanup on the
projector — **a demonstration only: it is not equivalent to full hands-on practice.**
Squads still run the full mission another day.

Mission 4 is the pressure point — its steps are scripted below. Follow them in order.

*📷 Screenshots in the teacher guide show a reference run — your hashes and messages
will differ. Match the **buttons and badges**, not the digits.*

---

## 🥷 PHASE 0 — Briefing, laws & the start-state record (4 min)

Roles seated. Read the **new laws** aloud, in unison: *"Nothing leaves this machine.
Genuine work is sacred. Cleanup restores; it never erases."*

Look at your squad repository in VS Code and confirm **four things — in order:**

1. **The practice material is here.** Explorer → the repository root shows
   **`DEPLOYING.md`** and **`.gitignore`**. *(If Explorer hides dot files: `Ctrl+,` →
   search **`files.exclude`** → uncheck **`**/.gitignore`**.)*
   - Open **`DEPLOYING.md`** and confirm **line 6** reads exactly:
     ```
     arcade at `/games` about two minutes after its PR merges.
     ```
   - Open **`.gitignore`** and confirm it already carries rules — `__pycache__/`,
     `node_modules/`, and the rest of your sensei's list.
   **Either file missing, or line 6 reads differently? STOP — raise your hand.** Your
   repository is not in today's baseline; only your sensei can restore it. Nothing you
   do alone fixes a missing baseline.
2. **The Status Bar (bottom-left) reads `main`.**
   **Not `main`? STOP — raise your hand.** We record the start before we move, and we
   never guess our way back.
3. **Source Control (`Ctrl+Shift+G`) shows no changes** — no M, no U, no staged files.
   A clean tree is the price of admission: today's changes are *deliberate*, and they must
   be the only changes in the room. *(It also proves `.gitignore` still holds its
   original rules — you will add exactly one line to it.)*
   **Changes listed? STOP — raise your hand.** If they are genuine unfinished work, your
   sensei helps you preserve them *first*. **Nobody stashes or discards real work to
   start this lesson** — that is the one thing this scroll will never ask of you.
4. **Record your start state** (this is what cleanup must reproduce):
   - Starting branch: **`main`** ✓ (Status Bar)
   - Starting commit: open **Source Control → the Graph / commit list** (the rows under
     the panel showing your history). The **top row is your starting commit.** In the
     tested build the rows show the **message and author but not the hash** — get the
     hash with one extra step: **right-click the top row → Copy Commit Hash**, then
     **paste** (`Ctrl+V`) into the first blank below and write the **message** beside it:
     `____________________` · `________________________________`
   *No Graph / commit list visible?* Right-click **`DEPLOYING.md` → Open Timeline** →
   right-click the top entry → **Copy Commit Hash** (or record its message) — then tell
   your sensei; the record still counts.

**The cloud warning — said out loud:** this repository **has** a GitHub home (B-1's
Publish Branch button is still sitting in Source Control). Today it is **not ours**. No
push, no pull, no sync, no PR, no branch work on GitHub — the origin exists so you can
*see* that we are not touching it. If you ever click a cloud control by accident:
**Escape at the first dialog, then tell your sensei. Publishing creates a remote branch
reference on GitHub; it is never harmless.** The sensei handles any remote correction —
no student cleans up a remote.

**Predict before Mission 1:** when you edit a file and save it, what will Source Control
show you? ________________________________

---

## 🥷 MISSION 1 — Read Your Own Scroll (`git diff`) (6 min)

**Operator: Loremaster · Verifier: Scout · Evidence recorder: Arena-Master**

**Purpose first:**
- **Concept:** what Git sees as changed — the difference between a file edited on disk
  and a change Git has recorded. `git diff` is the magnifying glass you reach for when
  something looks wrong, not a ritual before every commit.
- **Predict:** Scout calls it in step 3 — addition or deletion?
- **Action:** edit one word → open the comparison → stage the file.
- **Observe:** one red `−`, one green `+`; the file moves from Changes to Staged Changes.
- **Explain:** **saved ≠ staged** — staging puts the change in the envelope; nothing is
  sealed yet.

1. Open **`DEPLOYING.md`** from the Explorer root. Find **line 6** and change the word
   `about` to `approximately`, so the line reads **exactly**:
   ```
   arcade at `/games` approximately two minutes after its PR merges.
   ```
   **Save** (`Ctrl+S`).
   *(This is your repository's deploy document — a fine place to practice, because
   today's edit is local-only: you will never commit it, and Phase 5 restores it to the
   letter.)*
2. Open **Source Control** (`Ctrl+Shift+G`). `DEPLOYING.md` sits under **Changes** with
   an **M** badge — *modified on disk, not yet in history.*
3. **Predict (Scout):** before you click — will the comparison show your new line as an
   addition or a deletion? __________________

   Click the file row. A **comparison opens** — in the tested build it is an **inline**
   view: the lines appear **one above the other**, the **old line in red with `−`**, your
   **new line in green with `+`**. *(Other machines show the two versions side by side —
   same marks, same colors, different layout.)* Find your line: **one addition, one
   deletion.**
4. Hover the file row → click the **`+` (Stage Changes)** icon. The file moves to
   **Staged Changes.** *(Staging = putting the change in the envelope.)*
5. Click it under **Staged Changes** — the comparison now shows **what you have chosen to
   seal** against what history already holds. Nothing is sealed yet. That is the point.

**Done when:** the file sits under Staged Changes and its staged comparison is open.
**Evidence (Arena-Master):** one **+** and one **−** seen: ______ · file under Staged: ______

🛟 **Rescue — comparison won't open?** Click the file's **name** in the list (not the
badge), or right-click it → **Open Changes**.

**Remember:** you ordinarily write small changes, run them, verify them, and commit for
submission. This is the tool you use **when something looks wrong** — not an extra step
every time.

---

## 🥷 MISSION 2 — Keep the Village Clean (`.gitignore`) (7 min)

**Operator: Arena-Master · Verifier: Loremaster · Evidence recorder: Scout**

**Purpose first:**
- **Concept:** what `.gitignore` does — hide *eligible untracked* files from Git's
  ordinary reporting — and what it does not do: remove files from disk, or untrack a
  committed file. **Your repository already has one** — this mission *adds* to it and
  never wipes it.
- **Predict:** badge? vanishes from disk? (step 2)
- **Action:** create `scratch.tmp`, append one rule, watch both lists.
- **Observe:** a **U** badge → the file disappears from Source Control yet stays in the
  Explorer; `.gitignore` itself shows **M**.
- **Explain:** ignore rules filter what Git has not recorded yet — **Git hides it, your
  folder keeps it.**

1. In the Explorer, right-click the empty root area → **New File** → type exactly
   `scratch.tmp` → type one harmless line inside (anything) → **Save**.
2. **Predict (Loremaster):** what badge will it get, and will it vanish from disk when we
   ignore it? Badge: ______ · Vanishes from disk? ______
3. Open Source Control: `scratch.tmp` sits under Changes with a **U** badge — *untracked*:
   Git has never heard of it.
4. In the Explorer at the repository root, open **`.gitignore`** (starts with a dot — it
   hides in plain sight; if Explorer hides it: `Ctrl+,` → search **`files.exclude`** →
   uncheck **`**/.gitignore`**).
5. **Read it first (Verifier):** it already carries your sensei's rules — `venv/`,
   `dist/`, `teacher/`, and friends. **Every one must survive today.**
6. Place the cursor at the **end of the last line**, press **Enter**, add exactly one new
   line:
   ```
   scratch.tmp
   ```
   **Save** (`Ctrl+S`). *Appended at the end — never replaced.*
7. Watch Source Control: **`scratch.tmp` disappears from the list.** *(Not there after a
   second? Click the **Refresh** icon at the top of Source Control.)* `.gitignore` itself
   now shows **M** — it is a tracked file you just modified.
8. **Verifier explains:** open the Explorer — `scratch.tmp` is **still there**, on disk.
   `.gitignore` hides the file **from Git, not from your folder.** And the rule has **no
   slash**, so it matches that filename in **any folder.**

**Teach — three rules of the ignore-scroll:**
- `.gitignore` applies to **untracked** files — the ones Git doesn't know yet.
- Adding a rule does **not** untrack a file already committed — listing
  `DEPLOYING.md` here would change nothing; it is already in history.
- **Never** ignore source files or anything the application needs. Ignore junk, builds,
  secrets — not the scroll itself.

*(Shortcut the sensei knows: right-click the file in Source Control → **Add to
.gitignore** — same rule, written for you. Today you wrote it by hand once, on purpose.)*

**Done when:** `.gitignore` carries your new line **with all original rules intact**, and
`scratch.tmp` is invisible to Source Control but visible in the Explorer.
**Evidence (Scout):** the rule, copied exactly: `____________________` · all original
rules still present: ______ · file still on disk: ______

🛟 **Rescue — still listed?** The rule must match the filename **exactly** — spelling,
dot, extension. Save `.gitignore`, then Refresh.

---

## 🥷 MISSION 3 — Wrong Branch? Change Course (7 min)

**Operator: Scout · Verifier: Arena-Master · Evidence recorder: Loremaster**

**Scenario:** you started work on `main` — then you realize the work belongs on its own
branch. The classic Genin mistake. Watch this: **you do not lose anything.**

**Purpose first:**
- **Concept:** a branch is created **from where you stand** — compatible uncommitted
  changes (staged, unstaged, untracked) carry over, and each file keeps its own state.
- **Predict:** will the M rows and the U row survive the switch? (step 3)
- **Action:** second edit + new file → create `feature/new-jutsu` → re-read the lists.
- **Observe:** the **same four rows**, `DEPLOYING.md` in **both** lists, Status Bar
  renamed.
- **Explain:** the branch only decides *where* changes would go **if** committed —
  nothing entered history; stash solves a *different* problem (Mission 4).

1. Open **`DEPLOYING.md`** again. Find **line 64** and change `not a failure` to
   `not as a failure`, so the line reads **exactly**:
   ```
   waiting. Present this as a fact of free hosting, not as a failure.
   ```
   **Save.**
2. Explorer → right-click the empty root area → **New File** → type exactly
   `new_jutsu.py` → type this, then **Save**:
   ```python
   def new_jutsu():
       return "Not yet summoned."
   ```
3. **Predict (Arena-Master):** you are about to create a branch. Will your M rows and your
   U row survive the switch? __________________

   Read Source Control aloud — **four rows**, and one file sits in **both** lists:
   - **Staged Changes:** `DEPLOYING.md` — Mission 1's line-6 change, *the envelope*
   - **Changes:** `DEPLOYING.md` — this mission's line-64 change, *outside the envelope*
   - **Changes:** ` M .gitignore` — Mission 2's rule, unstaged
   - **Changes:** `?? new_jutsu.py` — untracked; Git has never heard of it
   *( `scratch.tmp` stays hidden — Mission 2's rule is doing its job. )*
4. Click the **branch name in the Status Bar** (bottom-left, reads `main`) → the branch
   picker opens → choose **Create new branch…** → type exactly `feature/new-jutsu` →
   Enter.

   ![Mission 3: the branch picker — click main at the bottom left, choose Create new branch, type the exact name](07-assets/create-new-branch.jpeg)

5. The Status Bar now reads **`feature/new-jutsu`.** New branch, active.
6. **Verify all four survived:** back in Source Control — the same four rows,
   `DEPLOYING.md` still in **both** lists. Nothing was committed. Nothing was lost.

**Teach — what just happened (and what did not):**
- `DEPLOYING.md` sits in **both** lists: a file can be *partly staged and partly not* —
  the line-6 change is in the envelope, the line-64 change is not. Staged and unstaged
  are two states of the **same** file.
- The staged change is **still staged** — the envelope traveled with you.
- The unstaged modifications are **still uncommitted** — M means "changed, not sealed."
- The new file is **still untracked** — U means "Git has never heard of it."
- **None of it entered the branch's committed history.** The branch only decided *where*
  the changes would go *if* you commit — which you will not do today.
- **Creating a branch from where you stand carries compatible uncommitted work with you.
  No stash needed.** Do **not** stash every time you switch branches — stash solves a
  *different* problem, and Mission 4 is where it belongs.

**Done when:** the Status Bar reads `feature/new-jutsu`, and all four rows are still
there — `DEPLOYING.md` still in both lists.
**Evidence (Loremaster):** branch name in Status Bar: `________________` · four rows
survived (DEPLOYING.md in both lists): ______

🛟 **Rescue — no "Create new branch…" in the picker?** `Ctrl+Shift+P` → type `branch` →
**Create Branch** → type the exact name.

---

## 🥷 MISSION 4 — Preserve Unfinished Work (`git stash`) (8 min)

**4a — Operator: Loremaster · Verifier: Scout · Recorder: —**
**4b — Operator: Arena-Master · Verifier: Loremaster · Recorder: Scout**

**Scenario:** you are on your feature branch, mid-work — and you need to check `main` for
a minute. Your work is **not ready to commit**. Commit would lie; discard would throw it
away. There is a third door: **the stash.**

**Purpose first:**
- **Concept:** the stash is temporary local parking for **tracked** changes; a plain
  stash excludes untracked files; a pop returns work to the working folder and does
  **not** remember staging.
- **Predict:** which rows remain after the stash? `scratch.tmp` hidden or visible?
  (4a, step 2)
- **Action:** stash with a message → view it → switch branch → pop → verify.
- **Observe:** no M rows (the ignore rule was parked too, so `scratch.tmp` reappears) →
  two M rows back, unstaged → empty stash list.
- **Explain:** the five truths below — especially why the rule vanished and rode home
  in the drawer.

> **Keyboard rotates at the line below.** 4a parks the work; 4b brings it home.

**4a — Park it (Loremaster drives):**

1. Save every open editor (`Ctrl+S` on each, or File → **Save All**) — unsaved work cannot
   be stashed.
2. **Predict (Scout) — two questions, out loud:**
   a. After the stash, which rows will be left in Source Control? ____________
   b. **`scratch.tmp` — still hidden, or visible again?** Why? ____________
3. Source Control → **`···` (More Actions)** menu → **Stash** → **Stash**. *(In the
   tested build the `···` sits on the commit-input row, right of **Commit** — on other
   versions it may live in the view header; match it by meaning.)*
   *(Not there at all? `Ctrl+Shift+P` → type `stash` → **Git: Stash** — the palette
   path always works.)*
4. A message box appears — the tested build reads: *"Optionally provide a stash message
   (Press 'Enter' to confirm or 'Escape' to cancel)."* Type a short one —
   `parked mid-mission` — and press **Enter.** *(Enter with nothing typed also works.
   **Escape cancels the whole stash** — don't. Wording varies slightly by version; it is
   the only stash message box.)*
5. **Verify the park:** back in Source Control — **no M rows at all.** What remains is:
   - `?? new_jutsu.py` — untracked files **never** enter a plain stash, and
   - **`?? scratch.tmp` — visible again!** Your `.gitignore` rule was itself a *tracked*
     change, so **the drawer took the rule too** — without it, Git sees the file again.
     Nothing is wrong and nothing is lost: the rule comes back with everything else at
     the pop. *(That is your predict-b: the drawer parks tracked changes, and a rule you
     wrote is a tracked change.)*
6. **Find your stash:** Command Palette (`Ctrl+Shift+P`) → type `stash` → **Git: View
   Stash…** → a picker opens listing your stash — the message you typed is right there in
   the row. *(Some versions also show a **Stashes** section in Source Control — look for
   it.)* **Inspect it, then press Escape to close the picker — viewing changes nothing.**

**4b — Bring it home (Arena-Master drives):**

7. Status Bar → switch to **`main`**. Confirm the Status Bar reads `main`. Both U files
   came along — they live in the folder, not on a branch. The M work did **not** come: it
   is parked in the drawer, which belongs to the repository, not to one branch.
8. Status Bar → switch back to **`feature/new-jutsu`**.
9. Source Control → **`···`** → **Stash** → **Pop Latest Stash.** *(One stash, one click
   — it comes home.)*
10. **Verify the return:**
    - **Two M rows are back**: `.gitignore` and `DEPLOYING.md`. *Mission 1's change is
      **unstaged** now: a pop returns work to the working folder, and staging is not
      remembered. `DEPLOYING.md` now holds **both** of today's edits — line 6 and
      line 64 — neither staged.*
    - **`scratch.tmp` is hidden again** — the rule rode home in the drawer.
    - `?? new_jutsu.py` never moved.
    - **View Stash…: the list is empty.** Everything you parked is retrieved.

> **The retrieval is mandatory.** A stash you never pop is work you believe you lost.
> **Never end a session with a stash in the drawer.**

**Teach — five truths about a stash:**
- It is **temporary local storage**, not a commit. It has no message in history, no hash
  the squad can see.
- It is **not pushed to GitHub** — and today nothing is pushed at all.
- It is **not shared with another shinobi's clone** — it lives in *this* folder's hidden
  vault only.
- A plain stash does **not** include untracked files — you watched the U row stay.
- Stash is **not** a merge-conflict resolution technique — that was the ILA's job, with
  Discard and Revert.

**Done when:** the stash was listed with your message, both M rows are back after the
pop, `scratch.tmp` is hidden again, and the stash list is empty.
**Evidence (Scout):** stash message seen: `________________` · both M rows returned:
______ · rule back (scratch.tmp hidden): ______ · list empty after pop: ______

🛟 **Rescue — "my work vanished!"** It did not. `Ctrl+Shift+P` → `stash` → **Git: View
Stash…** shows it; **Pop Latest Stash** brings it back. That pair is the whole rescue.
🛟 **Rescue — stash did nothing / changes still listed?** The message box was probably
cancelled with Escape. Run **Stash** again, press **Enter**.
🛟 **Rescue — a dialog warns about unsaved changes?** Save the files (`Ctrl+S`) first, or
accept the save option — wording varies between versions; the fix is always *save first*.

---

## 🥷 PHASE 5 — Cleanup: restore the start state (5 min)

**This repository continues after today** (SG14 and the squad project live here), so B-3
ends the way a shinobi leaves a training ground: **exactly as it was found.** You recorded
the start state in Phase 0 — now reproduce it. **Keyboard rotates: three turns, three
shinobi.**

**Purpose first —** *Concept:* restore a recorded state with **restore**, never rewrite
(no reset, no clean-all). *Action:* discard two tracked files, delete two temporary
files, retire the branch. *Observe:* the four checks match the Phase-0 record.
*Explain:* why restore-not-reset is the safe door when a repository keeps real work.

**The target state (read aloud, Scout):** on `main` · starting commit still on top ·
**no changes of any kind** · **empty stash list** · only the repository's original files —
`scratch.tmp` and `new_jutsu.py` gone, `DEPLOYING.md` back to its original text (line 6
reads `about two minutes…` again), `.gitignore` back to its original rules.

**🧹 Turn 1 — Loremaster: return the tracked files**
1. Status Bar → switch to **`main`** if you are not there yet.
2. Source Control → under Changes: **`.gitignore`** and **`DEPLOYING.md`** — right-click →
   **Discard Changes** (↩), one at a time. *(Discard returns a file to its last committed
   state — for these two, that state is exactly the Phase-0 baseline, because B-3 made
   no commits.)*
   - **A confirmation may appear before the file reverts** — on some machines it is a
     dialog **outside** the VS Code window (Windows asks too). Read it, then **confirm**
     — it discards only the file you chose. Can't find it? Check the taskbar, then
     **STOP and tell your sensei** — and never assume a discard happened (or failed)
     without the content check in step 4.
   *After discarding `.gitignore`, `scratch.tmp` may pop back into the list as `??` —
   expected: the rule went away too. Turn 2 removes it.*
3. **Only these two.** A row you do not recognize as B-3's? **STOP — raise your hand.**
   Nobody discards a file they cannot account for.
4. **Content check:** open `DEPLOYING.md` → line 6 reads
   `arcade at `/games` about two minutes after its PR merges.` — **the baseline,
   restored to the letter.** ✓

**🧹 Turn 2 — Arena-Master: remove the B-3 untracked files**
1. Explorer → select `scratch.tmp` → **Delete** — **confirm** the dialog if one
   appears (wording varies; it may even open outside the VS Code window).
2. Explorer → select `new_jutsu.py` → **Delete** — confirm the same way.
3. These two only — they were born in this mission. Anything else untracked? **STOP —
   raise your hand.**

**🧹 Turn 3 — Scout: retire the branch and verify**
1. `Ctrl+Shift+P` → type `Delete Branch` → **Delete Branch…** → choose
   **`feature/new-jutsu`**. *(The picker may also list your older B-1/B-2 branches —
   **leave those alone**; they are history, not B-3's. Only the temporary branch goes.)*
2. **Verify the target state — four checks, out loud:**
   - Status Bar reads **`main`** ✓
   - Source Control shows **no changes** ✓
   - **View Stash…** list is **empty** ✓
   - Graph/commit-list top row matches your recorded **starting hash and message**
     (paste-check against your Phase-0 record) ✓

**The cleanup law:** cleanup **restores** — it never rewrites history, and it never runs a
command this scroll does not teach. If the four checks do not match, or anything looks
unexpected: **stop and raise your hand.** Your sensei restores from the repository — that
is what it is for. *This scroll deliberately contains no reset and no "discard
everything": those tools are too blunt for a room full of real work.*

**Evidence (Scout):** four checks matched: ______ · stash list empty: ______ ·
temporary branch gone: ______ · line 6 back to baseline: ______

🛟 **Rescue — "Delete Branch…" not found or it refuses?** The palette entry appears only
while a repository is open — search `Delete Branch` again. It refuses if you are *on* the
branch (switch to `main` first) — then ask your sensei before trying anything else.
🛟 **Rescue — a file reappears after discarding?** Refresh Source Control; if it is
genuinely back and you cannot account for it, **stop and raise your hand** — do not
discard it twice.

---

## 🥷 PHASE 6 — Decision drill & evidence (3 min)

**Four doors, four problems — the decision table (said aloud):**

| Situation | Appropriate action |
| --- | --- |
| Started editing on `main`; the work belongs on a branch | Create a new branch from the current state |
| Working on an existing branch and need to set unfinished work aside temporarily | Stash — and **pop it before you leave** |
| Want to discard an unwanted uncommitted change | VS Code Discard Changes (↩) |
| Want to undo a change that has already been shared | `git revert` — already taught in B-2 ILA |

Branch switching, stashing, discarding, and reverting **solve different problems.** Know
which door before you reach for one.

**Decision drill (sensei reads, squad names the door out loud, recorder ticks):**
1. "You started editing on `main`; the work belongs on a branch." → ______________
2. "You are mid-work on your feature branch; you must check `main`; it is not ready to
   commit." → ______________
3. "You typed a line by mistake; you never want it anywhere." → ______________
4. "A bad change is already on shared `main`; everyone pulled it." → ______________
5. "`scratch.tmp` keeps appearing in Source Control." → ______________

**✅ Evidence — all five, or the training is incomplete:**

| # | Mission | Recorder confirms |
| --- | --- | --- |
| 1 | Read Your Own Scroll | one **+** and one **−**; file under Staged Changes |
| 2 | Keep the Village Clean | `scratch.tmp` hidden from Git, still on disk; **original rules intact** |
| 3 | Wrong Branch? | Status Bar reads `feature/new-jutsu`; **all four rows survived** |
| 4 | Preserve Unfinished Work | stash listed with the message; **two M rows** back; rule back; list empty |
| 5 | Cleanup | four checks matched — `main`, clean, empty stash, starting commit on top |

---

## 🥷 Exit State — what your repository looks like now

**It looks exactly like Phase 0.** That is the whole point:

- Status Bar: **`main`**
- Source Control: **no changes** — every deliberate B-3 modification restored (both
  `DEPLOYING.md` edits gone — line 6 matches the original text again), both B-3
  untracked files deleted, `.gitignore` carrying its original rules plus nothing else
- **Stash list: empty** — nothing parked, nothing lost
- **No `feature/new-jutsu`** — the temporary local branch is gone; your older B-1/B-2
  branches are untouched
- **History: unchanged** — you never committed, so your starting commit is still on top,
  exactly as recorded
- **Remote: untouched** — you never pushed, pulled, synced, or opened a PR. The GitHub
  repository is what it was this morning.

**Training complete:** ________  **Sensei stamp (optional):** ________
*Optional bonus — completed alongside your B-series work, not in place of it.*

---

## 🧭 Appendix — Optional Git CLI equivalents (reference only)

**VS Code is your pathway — the Shell Law stands: students type no commands during B-3.**
This appendix exists for the **sensei** (coaching from the side) and for any environment
where a GUI step is **unavailable, ambiguous, or fails**. CLI use is an optional
fallback, never a required student competency. Every command matches the Option A
sequence exactly.

**Preflight — verify before you begin**

```bash
git status --short --branch    # branch + every change in one glance
git branch --show-current      # current branch name
git rev-parse HEAD             # the exact starting commit (full hash)
git stash list                 # must be empty before B-3 begins
```
*Purpose:* confirm tree, branch, starting commit, and stash state. **Stop** if the tree
is not clean or shows unexpected work — the same rule as Phase 0.

**Mission 1 — diff and staging**

```bash
git diff -- DEPLOYING.md            # unstaged: working folder vs the envelope
git add DEPLOYING.md                # move the change into the envelope (stage)
git diff --cached -- DEPLOYING.md   # staged: envelope vs local history
```
*Purpose:* `git diff` shows **unstaged** changes; `git diff --cached` shows what staging
has chosen — the two sides of *saved ≠ staged*.

**Mission 2 — ignore rules**

```bash
git status --short              # scratch.tmp should NOT be listed after the rule
git check-ignore -v scratch.tmp # names the rule and line that hides the file
```
*Purpose:* `.gitignore` hides *eligible untracked* files from ordinary status reporting;
it never removes a file from disk and never untracks a committed file.

**Mission 3 — branch creation with existing changes**

```bash
git switch -c feature/new-jutsu   # new branch at the current commit; compatible
                                  # working-tree and index changes carry over
git status --short --branch       # the same rows, a new branch name
```
*Purpose:* the new branch starts at the current commit, and compatible uncommitted
changes carry across the switch. *(Not every change carries in every situation — a
conflict can stop a switch; that is why you verify the result rather than assume it.)*

**Mission 4 — stash and retrieval**

```bash
git stash push -m "parked mid-mission" -- DEPLOYING.md .gitignore
git stash list                            # the drawer, listed
git stash show -p "stash@{0}"             # peek at what is parked
git switch main                           # untracked files travel; M work stays parked
git switch feature/new-jutsu              # back to the branch before retrieving
git stash pop                             # retrieve; staging is not remembered
git status --short --branch               # two M rows back (unstaged), U files present
```
*Purpose:* the stash temporarily parks the two named **tracked** files; a plain stash
does **not** include untracked files — and because the `.gitignore` rule was itself a
tracked change, `scratch.tmp` becomes visible again while the rule is parked. A normal
pop restores content but does not remember staging.

**Cleanup — tracked files** *(only after confirming the Phase-0 tree was clean and every
remaining change belongs to B-3)*

```bash
git switch main
git restore --source=HEAD --staged --worktree -- DEPLOYING.md .gitignore
```
*Purpose:* restores only the two named files — index and working folder — from the
recorded baseline commit. **Never run this in a repository containing genuine unfinished
student work.**

**Cleanup — temporary untracked files (preview first)**

```bash
git clean -n -- scratch.tmp new_jutsu.py   # DRY RUN: lists exactly what would go
```
Inspect the preview. Proceed **only** if it lists exactly the two B-3 files:

```bash
git clean -f -- scratch.tmp new_jutsu.py   # path-restricted removal
```
*Purpose:* the `--` path restriction is the safety — **never substitute an unrestricted
`git clean`.** *(Explorer Delete remains the primary approach.)*

**Cleanup — local branch**

```bash
git switch main
git branch -d feature/new-jutsu   # refuses if unmerged — that refusal is protection
```
*Purpose:* safe delete only. Do **not** treat `git branch -D` as a routine fallback; if
safe deletion fails, stop and ask the sensei.

**Final verification**

```bash
git status --short --branch
git rev-parse HEAD
git branch --show-current
git stash list
```
Compare every line against the Phase-0 record. **No cleanup is complete until the
working tree, branch, HEAD, and stash state all match the starting record.**

---

**Rescue guide & the full Teacher's Tale:** `teacher/mission_b3_teachers_tale_rescue.md`
**Sensei preparation (incl. the pre-B-3 baseline check):** `teacher/mission_b3_teacher_prep.md`
