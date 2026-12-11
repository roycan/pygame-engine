# 🌀 RogueEdu — MISSION B-1: Three Shinobi, One Shared Game

*(Mission B-1 · SG 13 · Chūnin Edition · VS Code Scroll · 35 minutes)*

> **-promotion on record—** your squad cleared the C-rank missions, so the village
> now issues you **chūnin** orders. B-rank work: one shared repository, three hands.

![The squad — three shinobi, one mission](3-shinobi-squad.png)

**Name:** ______________________ **Squad:** ______ **My shinobi role:** ______________ **Machine:** ______

**Sensei-prepared before today (you can trust it):** every machine is signed in to
GitHub, and the **baseline game** was verified by the sensei on the **sensei's
repository** — the link posted on the LMS. Your squad's **own** repository does not
exist yet: **your squad forges it in Phase 1, Step 1B.** One honest warning: a fresh
machine may not know a shinobi's name yet. If Git ever asks for your **name and
email**, that is normal — Rescue R-1 in Phase 1 fixes it in one minute.

**The mission:** three shinobi. Two independent contributions. One playable game.
One shared history. The mission succeeds when **both improvements live in one game you
can play**, and you can **show the Git history that proves how they got there**.

---

**Village laws:**
1. **Predict before you run.** A wrong prediction is information, not failure.
2. **One change at a time.** Then run and observe.
3. After **90 seconds** stuck → raise your hand. That's the rule, not defeat.
4. **Write your evidence. Evidence is your rank.**
5. **"You decide. The engine acts."** — and a merge only *combines histories*.
   It never proves the game works. **You prove the game.**

**Shell Law — today's exception:** earlier scrolls spoke **Git Bash only**. This scroll
speaks **VS Code Source Control**, because that is what SG 13 teaches. Git Bash appears
only where you see the ⚖️ mark (the chakra check) and in the rescue guide. One
interface at a time — that is the law.

---

## 🥷 Your Squad — pick your shinobi (keyboard rotates at every phase line)

| Shinobi | Contribution | Works in |
| --- | --- | --- |
| **Loremaster** | The Elder's dialogue grows wiser | `rogue_edu/student_starter/classes.py` |
| **Arena-Master** | A second Slime guards the grove | `rogue_edu/student_starter/game_config.py` |
| **Scout** | Integrates both contributions, verifies the game | the `main` branch |

![Loremaster](loremaster.png) ![Arena-Master](arena-master.png) ![Scout](scout.png)

Each shinobi drives **their own machine** and their **own copy** (clone) of the squad
repository — three shinobi, three independent histories. (The squad repository itself
is born in Phase 1, Step 1B.) Squad of four? Welcome the **Co-Scout / Field Tester**:
they clone the squad URL with everyone else, then pull the finished `main` again and
re-verify everything in Phase 5.

**⚠️ Why separate files?** Two shinobi editing two *different* files cannot collide on
the same line — the usual source of merge fights. That makes a clean merge *likely*,
never *guaranteed* (a wandering hand can still edit off-territory). And remember Law 5:
even a clean merge proves nothing until the game runs.

**The map of one change** — every edit travels five stations. Say them aloud once:

> **Working folder** → *(stage)* → **Staged** → *(commit)* → **Local history** →
> *(push)* → **GitHub (remote)** → *(pull)* → **Teammate's machine**

Saving a file is **not** committing. Committing is **not** pushing. Pushing does
**not** update anyone's machine. Only a **pull** does.

---

## 🥷 PHASE 0 — Mission Briefing (1 min)

Assign roles, sit at your machines, open this scroll on the Navigator's screen.
Retrieve the **sensei's repository link** from the **LMS (Google Classroom)** and
write it here: `________________________________`

Your squad's **own** link does not exist yet — your squad forges it in Phase 1, and
the founder writes it here: `________________________________`  *(Two links, two
jobs: the sensei's link is the source; the squad link is your home. Never mix them.)*

---

## 🥷 PHASE 1 — Clone the Village, Then Make It Yours (9 mins — founder first, joiners right after)

![Phase 1, Step 1: Clone Git Repository](07-assets/welcome.jpeg)

**Step 1A — Clone the sensei's game (every shinobi, own machine):**
1. VS Code → **Welcome tab → "Clone Git Repository…"** (or `Ctrl+Shift+P` →
   **Git: Clone**). Paste the **sensei's** URL, choose **Documents**, **Open** when
   asked. What lands on your machine: the game files **and** a hidden `.git` folder —
   the sensei's history. Step 1B is about that folder.

**Step 1B — Make it your squad's own (Loremaster drives; Arena-Master & Scout: write
your Phase 2 predictions while you wait):**

The hidden `.git` folder is Git's **history vault** — every scroll this repository
has ever sealed, starting with the sensei's. A squad needs its **own** vault and its
**own** history. So the founder retires the sensei's vault and opens a fresh one:

2. **Unhide the vault.** `Ctrl+,` (Settings) → search **`files.exclude`** → uncheck
   **`**/.git`**. The hidden `.git` folder appears in the Explorer. *(VS Code hides
   vaults by default so nobody pokes one by accident.)*
3. **Delete the vault.** Right-click `.git` in the Explorer → **Delete**. *(The game
   files stay on disk; the sensei's history is gone. Your folder is now just a folder
   with a game in it — no repository at all. Exactly what we want: a blank page to
   write squad history on.)* Then tick `**/.git` back on — hidden vaults are happy
   vaults.
4. **Open the squad vault.** Source Control panel (`Ctrl+Shift+G`) → **Initialize
   Repository** (or `Ctrl+Shift+P` → **Git: Initialize Repository**).
5. **Seal the first squad scroll:** click the **`+`** on the **Changes** header (stage
   everything), message `baseline: sensei's verified game`, **Commit**.
6. **Give the squad a home on GitHub:** click **Publish Branch** → **Publish to
   GitHub private repository** → name it `rogue-edu-squad-1` (squad number!) → Enter.
   GitHub opens in your browser: **this repository is your squad's now.**
7. **Invite the squad:** on the GitHub page → **Settings → Collaborators → Add
   people** → add Arena-Master's and Scout's usernames. They accept from their
   GitHub notifications. *(No invite = no push. A teammate whose push later fails
   with **403** comes back to this step.)*
8. **Arena-Master & Scout:** Welcome tab → **Clone Git Repository…** → paste the
   **squad's** URL (Loremaster's `rogue-edu-squad-1`), choose **Documents**, **Open**.

*(If the LMS link is already your squad's **own** repository — not the sensei's —
skip Step 1B: clone that link in Step 1A and you are already home.)*

> 🛟 **Rescue R-1 — Git says "Please tell me who you are"** (or asks for a **name**
> and **email**). Not a bug: every commit is **signed** with its author's name and
> email, and this machine doesn't know your signature yet. Once per machine, in
> Git Bash (⚖️):
> ```
> git config --global user.name "BraveKnight"
> git config --global user.email "brave.knight@school.edu"
> ```
> Use the name and email your sensei gave you — ideally the email linked to your
> GitHub account. Then click **Commit** again. You will never see this message on
> this machine again.

**Step 1C — the chakra check (every shinobi, on the squad repository):**
9. ⚖️ Open a terminal — click the **`∨` next to `+`** in the terminal panel → choose
   **Git Bash**. *(PowerShell speaks a different dialect. This scroll speaks Git
   Bash — one interface at a time, the law.)*

   ![Phase 1 — open Git Bash from the terminal panel's `∨` menu](07-assets/git-bash.jpeg)

   ```
   cd rogue_edu
   python check_my_class.py
   ```

**Expected result — the village is healthy:**
```
[PASS] Hero 'BraveKnight' inherits Hero -- the engine drives its turns from your keyboard.
[PASS] Villain 'Slime' inherits Villain and act() returned AttackAction(dx=1, dy=0).
[PASS] NPC 'Elder' inherits NPC and interact() returned a SpeakAction.

Summary: 3 passed, 0 warnings, 0 failures.
```

10. ⚖️ Still in Git Bash, read your machine's history line:
    ```
    git log --oneline -1
    ```

**✅ Evidence 1 of 3 — Git history.** All three machines write the **same short hash**:
`________`  (Three machines, one shared history. That is the point.)

**If it differs:** that machine cloned the **sensei's** repository instead of the
**squad's** — delete the folder, re-clone the squad URL (Step 1A with the right link).

---

## 🥷 PHASE 2 — Two Paths Diverge (6 mins — Loremaster & Arena-Master in parallel; Scout plans)

![Phase 2, Step 1: Click 'main' at bottom left → Select 'Create new branch…'](07-assets/create-new-branch.jpeg)

**Loremaster (own machine, own clone):**
1. Click the **branch name in the status bar** (bottom-left) → **Create new branch…**
   → type exactly: `feature/elder-lore` → Enter. *(You branched from `main`.)*
2. Open `rogue_edu/student_starter/classes.py`. Find the Elder's `interact` and make
   the quoted line read **exactly**:
   ```python
   def interact(self, view):
       return SpeakAction(
           "Two slimes now guard this grove, traveler. They strike only when close "
           "-- keep your back to a corner!"
       )
   ```
3. **Save.** **Predict:** when your words reach the merged game, bumping the Elder
   will show: ________________________________

**Arena-Master (own machine, own clone):**
1. Status bar → **Create new branch…** → exactly: `feature/second-slime`.
2. Open `rogue_edu/student_starter/game_config.py`. Directly **below** the existing
   `game.add_villain(Slime(x=7, y=7))` line, add:
   ```python
   game.add_villain(Slime(x=4, y=7))  # grove guard (Arena-Master)
   ```
3. **Save.** **Predict:** the grove guard will behave ______________ compared to the
   first slime. *(Think: did anyone change the Slime's `act`? Read your file.)*

**Scout (own machine, own clone — never edits a feature file):**
1. ⚖️ In Git Bash, watch the remote while your squad works: `git fetch origin`
   then `git branch -r`. Record the moment each branch appears:
   `feature/elder-lore` seen at ____:____ · `feature/second-slime` seen at ____:____
2. Write your integration plan: which branch merges first? What will a *clean merge*
   prove, and what will it **not** prove?
   ______________________________________________________________

**Look around the squad:** three machines, three `main` branches untouched, two new
branches growing in private. Nobody's game broke. **That is what branching is for.**

---

## 🥷 PHASE 3 — Ledger Your Work (5 mins — Loremaster & Arena-Master in parallel)

![Phase 3, Steps 1–4: Stage, Commit, and Publish](07-assets/commit.jpeg)

**Each developer, on their own machine and branch:**
1. Open the **Source Control panel** (`Ctrl+Shift+G`). Your file sits under
   **Changes** with an **M** badge. Predict first: has your edit entered history yet?
   ______ *(No. Saved ≠ committed.)*
2. Hover the file → click the **`+` (Stage)** icon. The file moves to **Staged**.
   *(Staging = putting the change in the envelope. Committing = sealing it.)*
3. Type a message that follows the formula, then click **Commit**:
   - Loremaster: `lore: Elder warns of the second slime and its strike range`
   - Arena-Master: `arena: second slime guards the grove`
   *(Git refusing with "Please tell me who you are"? That is Rescue R-1 from Phase 1
   — a signature problem, once per machine. Fix it, then click **Commit** again.)*
4. Click **Publish Branch** (the cloud button). Your branch — which exists only on
   your machine until now — flies to GitHub. This is **push**.
5. **Say what just happened:** my commit lives in ______ history and ______ history.
   *(local + remote — two places, one commit.)*

**Scout:** keep your fetch watch running. By the end of this phase you should see
**both** `origin/feature/...` branches on the remote.

**✅ Evidence 1 of 3 — Git history (grows):** each developer records their commit's
short hash: Loremaster `________` · Arena-Master `________`

---

## 🥷 PHASE 4 — The Scout Integrates (6 mins — Scout drives, squad watches)

**Scout's law — say it aloud before touching anything: "I am on main."**
(Check the status bar. Merging onto the wrong branch is the classic Genin mistake —
rescue card #4 tells the story.)

![Phase 4, Steps 1–2: Pull & Merge](07-assets/pull-branch.jpeg)

1. Status bar → switch to **`main`** → Source Control **⋯ menu → Pull**.
   *(Fetch happened in Phase 2; Pull = fetch + integrate into your working folder.)*
2. `Ctrl+Shift+P` → **Git: Merge Branch…** → choose **`origin/feature/elder-lore`**.
   Repeat → **`origin/feature/second-slime`**.
   *(Don't see them? `Git: Fetch` first — rescue card #2.)*
3. Push the integrated `main`: Source Control panel → **Push**.
4. ⚖️ Verify the village (Git Bash):
   ```
   cd rogue_edu
   python check_my_class.py
   git log --oneline --graph -6
   ```

**Expected result:** `Summary: 3 passed, 0 warnings, 0 failures.` — and the top of
your graph shows a **merge commit with two parents** (two lines flowing in).

![Phase 4, Step 4: Evidence 2 of 3 — compare your graph to this one](07-assets/finish-log.jpeg)

**✅ Evidence 2 of 3 — Integration.** Scout records:
- Merge output said "no conflicts": ______ (VS Code merged without asking you to fix anything)
- Merge commits visible in the graph: ______ (how many?)
- **The honest line, copied verbatim:** a clean merge proves ______, not ______.
  *(histories combined · a working game)*

**⚖️ Teacher's Tale (optional, ~2 min, projector):** last term a squad merged cleanly
and the chakra check said 3 PASS — and the game still crashed the moment a slime
walked farther than four tiles. One missing word: `WaitAction` was never *imported*.
Ask your sensei for the full story — or live it in the rescue guide's Tale.

---

## 🥷 PHASE 5 — The Village Reunites (4 mins — all three shinobi)

![The training ground — where both contributions meet](training_ground.png)

**Each developer (Loremaster, Arena-Master):**
1. Status bar → switch to **`main`** → **Pull**.
2. Your game just changed **because you pulled**. Nobody sent you files. History did.

**All three shinobi — verify the SAME combined game:**
1. ⚖️ Chakra check once more on `main`: expect `Summary: 3 passed, 0 warnings, 0 failures.`
2. Launch with the lab's **shared RogueEdu environment** — your sensei built it once
   on this computer, outside every clone:
   ```
   ~/rogue-edu-env/Scripts/python.exe app.py
   ```
   Then open **http://127.0.0.1:5000**. `ModuleNotFoundError: flask`? Rescue card #6.
3. **Observe and check your predictions:**
   - ______ slimes on the board *(look for two 🟢 — one at (7,7), one at (4,7))*
   - Bump the Elder 🧙: his line reads ________________________________
   - The grove guard behaves ______________ the first slime *(predicted in Phase 2 —
     it **chases exactly like the first**: nobody touched the Slime's `act`)*

**Squad of four — Co-Scout / Field Tester:** on the fourth machine, pull `main`
independently and re-verify all three evidence categories. Your squad's rank is
doubled-checked by a shinobi who never touched either branch.

**✅ Evidence 3 of 3 — Actual game verification.** Every shinobi records their own
observations above. **A merge combined the histories. The chakra check passed. Only
running the game proved the mission.**

---

## 🥷 PHASE 6 — Evidence Scroll & Exit (4 mins)

**Your three evidence categories — all three, or the mission is incomplete:**
| # | Category | Where it lives |
| --- | --- | --- |
| 1 | **Git history evidence** | commit hashes, branch names, merge commits in the graph |
| 2 | **Integration evidence** | clean merge output, two-parent merge commits on `main` |
| 3 | **Actual game verification** | chakra check + what you SAW: two slimes, the Elder's new words |

**Exit questions — answer in your scroll:**
1. The **M** badge appeared when you saved. What had changed on disk, and what had
   **not** changed in history? ______________________________________________
2. The instant after **Commit**, who could see your work? After **Push**?
   ______________________________________________
3. Your teammate pushed to `main`. When did YOUR game change?
   ______________________________________________
4. The merge said "no conflicts." Did that prove the game works? What proved it?
   ______________________________________________
5. **Fetch vs Pull:** what does `fetch` show you, and what does `pull` do on top of it?
   ______________________________________________
6. In Phase 1 you deleted the sensei's `.git` folder. What disappeared forever, what
   stayed on your disk, and why did the squad need it gone?
   ______________________________________________

**Rank earned:** ________  **Sensei stamp:** ________
*Chūnin who complete all three evidence categories are mission-ready for SG 14's
group missions — where the squad meets a real merge conflict, on purpose.*

---

**Rescue guide & the full Teacher's Tale:** `teacher/mission_b1_teachers_tale_rescue.md`
**Sensei preparation:** `teacher/mission_b1_teacher_prep.md` · **Fallback missions:** `teacher/mission_b1_fallbacks_ab.md`
