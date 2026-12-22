# 🌀 RogueEdu — MISSION B-3: The Shinobi's Working-Tree Toolkit

*(Mission B-3 · Optional Bonus · Chūnin Edition · VS Code Scroll · 35 minutes)*

> **Optional enrichment —** this is a bonus workshop, not a required SG competency.
> Run it any time after the B-2 ILA; it does not count toward rank on its own.

*Inspect your work. Protect your repository. Switch tasks without losing progress.*

![The squad — three shinobi, one mission](3-shinobi-squad.png)

**Name:** ______________________ **Squad:** ______ **My shinobi role:** ______________ **Machine:** ______

**Sensei-prepared before today (you can trust it):** your squad's **practice village** is
open in VS Code — a plain folder with two small scrolls inside, **one baseline commit**,
and **no GitHub home at all**. No sign-in, no network, nothing to install: this mission
never leaves this machine. One warning up front: Source Control may show a blue
**Publish Branch** button. **Leave it alone today** — it would try to give this village a
GitHub home it doesn't have. If you ever click it by accident, press **Escape** at the
first dialog and tell your sensei. Nothing was created.

**The mission:** four tools, one workspace — **inspect what changed, ignore what doesn't
belong, change course without losing work, and park unfinished work safely.** The theme,
say it once: **manage your local workspace before your changes become part of shared
history.**

**The map of one change** — you already know it from B-1:

> **Working folder** → *(stage)* → **Staged** → *(commit)* → **Local history** →
> *(push)* → **GitHub (remote)** → *(pull)* → **Teammate's machine**

Today you live **entirely at the first station.** You will not commit once. The stash is
a **drawer beside the working folder** — not a station on the line. It never enters
history.

---

**Village laws (carried from B-1):**
1. **Predict before you run.** A wrong prediction is information, not failure.
2. **One change at a time.** Then run and observe.
3. After **90 seconds** stuck → raise your hand. That's the rule, not defeat.
4. **Write your evidence. Evidence is your rank.**

**New law for this mission:** **saved ≠ staged ≠ committed ≠ pushed** — four different
moments, never collapse them. And a **stash is a drawer**: it holds your work on *this*
machine only, and only you can open it again.

**Shell Law — today's exception:** earlier scrolls spoke Git Bash at the ⚖️ marks. This
scroll speaks **VS Code only** — no commands to memorize, no terminal to open. If a
control is not where this scroll says it is, **explore**: Source Control, the Status Bar,
or the Command Palette (`Ctrl+Shift+P`). Finding the control is part of the mission.

**No chakra check today** — the practice village has no engine. Your evidence is Source
Control itself: the badges, the lists, and the diff you can read.

---

## 🥷 Your Squad — keyboard rotates at every mission line

| Shinobi | Duty today |
| --- | --- |
| **Loremaster** | Drives Mission 1 and Mission 4a; verifies Mission 2 and 4b |
| **Arena-Master** | Drives Mission 2 and Mission 4b; verifies Mission 1 and 3 |
| **Scout** | Drives Mission 3; verifies Mission 4a; records evidence |

![Loremaster](loremaster.png) ![Arena-Master](arena-master.png) ![Scout](scout.png)

**One squad, one machine, one practice village.** The keyboard **rotates at every mission
line** — the operator drives, the verifier watches the same screen and answers the
predict question, the recorder ticks the evidence. **Do not let one student perform all
the operations.**

**⏱ Timing — Version C (the full three-shinobi run):**

| Time | Activity |
| ---: | --- |
| 3 min | Briefing |
| 6 min | Mission 1 — Read Your Own Scroll |
| 7 min | Mission 2 — Keep the Village Clean |
| 7 min | Mission 3 — Wrong Branch? Change Course |
| 8 min | Mission 4 — Preserve Unfinished Work |
| 4 min | Mission review and decision drill |
| **35 min** | **Total** |

Mission 4 is the pressure point — its steps are scripted below. Follow them in order.

*📷 Screenshots show a reference run — your file names and branch names will differ.
Match the **buttons and badges**, not the digits.*

---

## 🥷 PHASE 0 — Briefing (3 min)

Roles seated. Read the **new law** aloud, in unison: *"Saved is not staged. Staged is not
committed. Committed is not pushed."*

Look at your practice village in VS Code and confirm three things:
1. The Status Bar (bottom-left) reads **`main`**.
2. Source Control (`Ctrl+Shift+G`) shows **no changes** — an empty, clean village.
3. There is a **Publish Branch** button somewhere in Source Control. Point at it. **That
   button is not ours today.** Ignore it for the whole mission.

**Predict before Mission 1:** when you edit a file and save it, what will Source Control
show you? ________________________________

---

## 🥷 MISSION 1 — Read Your Own Scroll (`git diff`) (6 min)

**Operator: Loremaster · Verifier: Scout · Evidence recorder: Arena-Master**

**Purpose:** understand what Git sees as changed — the magnifying glass you reach for when
something looks wrong, not a new ritual before every commit.

1. Open `mission_log.txt` from the Explorer. Make line 3 read **exactly**:
   ```
   Day 2: Two dummies guarded the grove.
   ```
   **Save** (`Ctrl+S`).
2. Open **Source Control** (`Ctrl+Shift+G`). Your file sits under **Changes** with an
   **M** badge — *modified on disk, not yet in history.*
3. **Predict (Scout):** before you click — will the comparison show your new line as an
   addition or a deletion? __________________

   Click the file row. A **comparison opens**: the last committed version beside yours —
   additions marked **+** in green, deletions **−** in red. Find your line: **one
   addition, one deletion.**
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

**Purpose:** some files must never become part of the repository — and `.gitignore` is
how you tell Git which ones.

1. In the Explorer, right-click the empty area → **New File** → type exactly
   `scratch.tmp` → type one harmless line inside (anything) → **Save**.
2. **Predict (Loremaster):** what badge will it get, and will it vanish from disk when we
   ignore it? Badge: ______ · Vanishes from disk? ______
3. Open Source Control: `scratch.tmp` sits under Changes with a **U** badge — *untracked*:
   Git has never heard of it.
4. Explorer → right-click → **New File** → type exactly `.gitignore` (yes, it starts with
   a dot) → type this one rule, then **Save**:
   ```
   scratch.tmp
   ```
5. Watch Source Control: **`scratch.tmp` disappears from the list.** *(Not there after a
   second? Click the **Refresh** icon at the top of Source Control.)*
6. **Verifier (Loremaster) explains:** open the Explorer — `scratch.tmp` is **still
   there**, on disk. `.gitignore` hides the file **from Git, not from your folder.**

**Teach — three rules of the ignore-scroll:**
- `.gitignore` applies to **untracked** files — the ones Git doesn't know yet.
- Adding a rule does **not** untrack a file already committed — listing
  `mission_log.txt` here would change nothing; it is already in history.
- **Never** ignore source files or anything the application needs. Ignore junk, builds,
  secrets — not the scroll itself.

*(Shortcut the sensei knows: right-click the file in Source Control → **Add to
.gitignore** — same rule, written for you. Today you wrote it by hand once, on purpose.)*

**Done when:** `scratch.tmp` is gone from Source Control but still in the Explorer, and
`.gitignore` holds the rule.
**Evidence (Scout):** the rule, copied exactly: `____________________` · file still on
disk: ______

🛟 **Rescue — still listed?** The rule must match the filename **exactly** — spelling,
dot, extension. Save `.gitignore`, then Refresh.

**No cleanup today:** nobody deletes anything. Your sensei restores the practice village
between runs — the file just sits there, ignored, harmless.

---

## 🥷 MISSION 3 — Wrong Branch? Change Course (7 min)

**Operator: Scout · Verifier: Arena-Master · Evidence recorder: Loremaster**

**Scenario:** you started coding on `main` — then you realize the work belongs on a
feature branch. The classic Genin mistake. Watch this: **you do not lose anything.**

1. Open `village_rules.txt`. Make Rule 2 read **exactly**:
   ```
   Rule 2: One change at a time - then run and observe.
   ```
   **Save.**
2. Explorer → right-click → **New File** → type exactly `new_jutsu.py` → type this, then
   **Save**:
   ```python
   def new_jutsu():
       return "Not yet summoned."
   ```
3. **Predict (Arena-Master):** you are about to create a branch. Will your M file and your
   U file survive the switch? __________________

   Open Source Control and observe the badges: `village_rules.txt` → **M** ·
   `new_jutsu.py` → **U** · (and Mission 1's file still waiting under Staged Changes).
4. Click the **branch name in the Status Bar** (bottom-left, reads `main`) → the branch
   picker opens → choose **Create new branch…** → type exactly `feature/new-jutsu` →
   Enter.

   ![Mission 3: the branch picker — click main at the bottom left, choose Create new branch, type the exact name](07-assets/create-new-branch.jpeg)

5. The Status Bar now reads **`feature/new-jutsu`.** New branch, active.
6. **Verify both survived:** back in Source Control — `village_rules.txt` still shows
   **M**, `new_jutsu.py` still shows **U**. Nothing was committed. Nothing was lost.

**Teach — what just happened (and what did not):**
- The tracked modification is **still uncommitted** — M means "changed, not sealed."
- The new file is **still untracked** — U means "Git has never heard of it."
- **Neither has entered the branch's committed history.** The branch only decided *where
  they will go* when you do commit — which you may do later, on this branch.
- **Creating a branch from where you stand carries compatible uncommitted work with you.
  No stash needed.** Do **not** stash every time you switch branches — stash solves a
  *different* problem, and Mission 4 is where it belongs.

**Done when:** the Status Bar reads `feature/new-jutsu`, and both the M and the U badge
are still there.
**Evidence (Loremaster):** branch name in Status Bar: `________________` · M survived: ______ ·
U survived: ______

🛟 **Rescue — no "Create new branch…" in the picker?** `Ctrl+Shift+P` → type `branch` →
**Create Branch** → type the exact name.

---

## 🥷 MISSION 4 — Preserve Unfinished Work (`git stash`) (8 min)

**4a — Operator: Loremaster · Verifier: Scout · Recorder: —**
**4b — Operator: Arena-Master · Verifier: Loremaster · Recorder: Scout**

**Scenario:** you are already on your feature branch, mid-work — and you need to check
`main` for a minute. Your work is **not ready to commit**. Commit would lie; discard
would throw it away. There is a third door: **the stash.**

> **Keyboard rotates at the line below.** 4a parks the work; 4b brings it home.

**4a — Park it (Loremaster drives):**

1. Open `village_rules.txt`. Make Rule 3 read **exactly**:
   ```
   Rule 3: Evidence is your rank - write it down.
   ```
   **Save** (`Ctrl+S`) — unsaved work cannot be stashed.
2. **Predict (Scout):** after the stash, what will be left in Source Control — and where
   will your edits be? Left: ______ · Edits are: ______
3. Source Control → **`···` (More Actions)** menu → **Stash** → **Stash**.
   *(Not there? `Ctrl+Shift+P` → type `stash` → **Git: Stash**.)*
4. A message box appears: *"Optionally provide a stash message."* Type a short one —
   `parked mid-mission` — and press **Enter.** *(Enter with nothing typed also works.
   **Escape cancels the whole stash** — don't.)*
5. **Verify the park:** back in Source Control — **no M badges on tracked files.** Only
   your **U** files remain (`.gitignore`, `new_jutsu.py`). Your tracked work is parked…
   and the U files stayed because **a normal stash does not take untracked files.**
6. **Find your stash:** Command Palette (`Ctrl+Shift+P`) → type `stash` → **Git: View
   Stash…** → a picker opens listing your stash — the message you typed is right there
   in the row. *(Some versions also show a **Stashes** section in Source Control — look
   for it.)* **Inspect it, then press Escape to close the picker — viewing changes
   nothing.**

**4b — Bring it home (Arena-Master drives):**

7. Status Bar → switch to **`main`**. Confirm the Status Bar reads `main`. Your two U
   files came along — they live in the folder, not on a branch. The M work did **not**
   come: it is parked in the stash, which belongs to the whole village, not to one
   branch.
8. Status Bar → switch back to **`feature/new-jutsu`**.
9. Source Control → **`···`** → **Stash** → **Pop Latest Stash.** *(One stash, one
   click — it comes home.)*
10. **Verify the return:** `village_rules.txt` shows **M** again — open it: your Rule 3
    line is back, word for word. Open **View Stash…** once more: **the list is empty.**
    Everything you parked is retrieved.

> **The retrieval is mandatory.** A stash you never pop is work you believe you lost.
> **Never end a session with a stash in the drawer.**

**Teach — five truths about a stash:**
- It is **temporary local storage**, not a commit. It has no message in history, no hash
  the squad can see.
- It is **not pushed to GitHub** — there is no GitHub here, and a stash would not go even
  if there were.
- It is **not shared with another shinobi's clone** — it lives in *this* folder's hidden
  vault only.
- A normal stash does **not** include untracked files — you watched the U badges stay.
- Stash is **not** a merge-conflict resolution technique — that was the ILA's job, with
  Discard and Revert.

**Done when:** the stash was listed with your message, your edit is back after the pop,
and the stash list is empty.
**Evidence (Scout):** stash message seen: `________________` · edit returned: ______ ·
list empty after pop: ______

🛟 **Rescue — "my work vanished!"** It did not. `Ctrl+Shift+P` → `stash` → **Git: View
Stash…** shows it; **Pop Latest Stash** brings it back. That pair is the whole rescue.
🛟 **Rescue — stash did nothing / changes still listed?** The message box was probably
cancelled with Escape. Run **Stash** again, press **Enter**.
🛟 **Rescue — a dialog warns about unsaved changes?** Save the file (`Ctrl+S`) first, or
accept the save option — wording varies between versions; the fix is always *save first*.

---

## 🥷 PHASE 5 — Mission Review & Decision Drill (4 min)

**Four doors, four problems — the decision table:**

| Situation | Appropriate action |
| --- | --- |
| Started coding on `main` and need a feature branch | Create a new branch from the current state |
| Working on an existing branch and need to set unfinished work aside temporarily | Stash |
| Want to discard an unwanted uncommitted change | VS Code Discard Changes / `git restore` |
| Want to undo a change that has already been shared | `git revert` — already taught in B-2 ILA |

Branch switching, stashing, discarding, and reverting **solve different problems.** Know
which door before you reach for one.

**Decision drill — the sensei reads a situation, the squad names the door out loud
(recorder ticks):**
1. "You started editing on `main`; the work belongs on a branch." → ______________
2. "You are mid-work on your feature branch; you must check `main`; it is not ready to
   commit." → ______________
3. "You typed a line by mistake; you never want it anywhere." → ______________
4. "A bad change is already on shared `main`; everyone pulled it." → ______________
5. "`scratch.tmp` keeps appearing in Source Control." → ______________

**✅ Evidence — all four, or the training is incomplete:**
| # | Mission | Recorder confirms |
| --- | --- | --- |
| 1 | Read Your Own Scroll | one **+** and one **−**; file under Staged Changes |
| 2 | Keep the Village Clean | `scratch.tmp` hidden from Git, still on disk; rule written |
| 3 | Wrong Branch? | Status Bar reads `feature/new-jutsu`; **M and U both survived** |
| 4 | Preserve Unfinished Work | stash listed with the message; edit returned; list empty |

---

## 🥷 Exit State — what your practice village looks like now

Leave it exactly like this — your sensei restores the pristine copy between runs:

- Status Bar: **`feature/new-jutsu`**
- **Staged Changes: empty** — Mission 1's change came back from the stash as a plain
  change (a pop returns work to the working folder; staging is not remembered)
- **Changes:** `mission_log.txt` (**M**) · `village_rules.txt` (**M**) — both uncommitted,
  exactly as designed
- **Untracked:** `.gitignore` (**U**) · `new_jutsu.py` (**U**)
- `scratch.tmp`: on disk, invisible to Source Control — ignored
- **Stash list: empty** — nothing parked, nothing lost
- **History: exactly one commit** (the baseline). You never committed today — everything
  you did lived *before* history. **That was the point.**
- **Remote: none.** Nothing was pushed. Nothing was shared. The whole mission happened on
  this machine.

**Training complete:** ________  **Sensei stamp (optional):** ________
*Optional bonus — completed alongside your B-series work, not in place of it.*

---

**Rescue guide & the full Teacher's Tale:** `teacher/mission_b3_teachers_tale_rescue.md`
**Sensei preparation:** `teacher/mission_b3_teacher_prep.md`