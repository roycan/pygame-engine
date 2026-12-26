# 🌀 RogueEdu — B-RANK MISSION · SG26: The Village Council

*(B-Rank Mission · SG26 Workshop · Grade 9 CS · VS Code Scroll · 35 minutes · meetings on paper, minutes on disk, no Git re-teaching)*

> **SG26 companion workshop —** your squad already knows how to put work on GitHub
> (B-1, B-2, the B-2 ILA). Today is **not** Git class. Today the council convenes:
> three shinobi, three rounds, and every single one of you **runs a meeting** and
> **takes the minutes** — because the graded FA asks for exactly that, and a meeting
> nobody documented never happened.

*Facilitate. Note. Participate. Rotate. Prove it in writing.*

![The squad — three shinobi, one mission](3-shinobi-squad.png)

**Name:** ______________________ **Squad:** ______ **My shinobi role:** ______________ **Machine:** ______

**Sensei-prepared before today:** one sample change-log on this scroll (below) and your
squad's practice folder. **Everything runs offline.** No GitHub clicks, no Meet, no
accounts — **no chakra check today.** Your evidence is `council_minutes.txt` with **three
round segments, each written by a different note-taker.**

**Purpose first:**
- **Concept:** a team meeting is a *workflow* — agenda → discussion → decisions →
  assigned tasks with deadlines → documented by a note-taker (SG26 §1.2) — and
  contribution history is **evidence to interpret**, not a score to count.
- **Predict:** before each round, the Scout predicts which of the three duties will be
  hardest for that facilitator (time? voices? decisions?).
- **Action:** three rounds with rotating Facilitator / Note-taker / Participant seats.
- **Observe:** by Round 3, **your name is in the Facilitator slot once and the
  Note-taker slot once** — recorded individually in each round's header and checked
  in the Phase 4 evidence boxes: the Note-taker dictates their segment and the
  Operator types it into the shared minutes document, so the file shows whose
  council it was, not whose fingers typed it.
- **Explain:** why "who does what by when" is the line that makes minutes worth
  keeping — and how a change log tells your council where to look.

**What you already know (recall only — nothing here is re-taught):** B-1 founded your
squad repository; B-2 put your work through review and integration; the B-2 ILA showed
you conflicts and recovery. Those skills run the *code* side of the graded FA (Part A).
Today builds the *meeting* side (Part B).

**Prerequisites, stated exactly:** B-1 + B-2 + B-2 ILA. **Mission B-3 is an optional
bonus — it is not a prerequisite and nothing in this scroll assumes it.** If your squad
never ran B-3, you lose nothing today.

**Village laws (carried):**
1. **Predict before you run.** A wrong prediction is information, not failure.
2. **One change at a time.** Then look and confirm.
3. After **90 seconds** stuck → raise your hand. That's the rule, not defeat.
4. **Write your evidence. Evidence is your rank.**

**New laws for this mission:**
- **The floor is shared.** A facilitator who talks most talks *for* the meeting, not
  *of* it — every voice gets a turn, or the round failed.
- **A decision without a name and a date is not a decision.** Note-takers record
  *member / task / deadline* or the segment is incomplete.
- **No Git commands today.** Reading evidence is not operating the repository.

---

## 🥷 Your Squad — two rotations at once

**Scroll duties (the seats you fill between rounds):**

| Shinobi | Duty today |
| --- | --- |
| **Navigator** | Reads each step aloud from this scroll, verbatim; calls the round changes |
| **Operator** | Hands on the keyboard for the current phase — creates and saves `council_minutes.txt`, types the segment the note-taker dictates |
| **Scout** | Predicts before each round, checks the change-log interpretation answers, verifies every minutes field is present |

**Council roles (the seats that rotate every round):**

| Council role | What the source requires of you (SG26 Part B) |
| --- | --- |
| **Facilitator** | Prepares from the agenda, keeps time, invites each voice, runs the discussion (goals, assignments, progress, deadlines, challenges), confirms each member's responsibilities at the close |
| **Note-taker** | Records **agenda · key discussion points · decisions · assigned tasks · responsible members · deadlines** — the source's exact list |
| **Participant** | Contributes progress and blockers, listens actively, communicates respectfully, accepts the task read back to them |

**The round rotation (all three shinobi, every seat, once):**

| Round | Facilitator | Note-taker | Participant |
| --- | --- | --- | --- |
| 1 | A | B | C |
| 2 | B | C | A |
| 3 | C | A | B |

*Scout fills the letters with real names:* A ____ · B ____ · C ____ — after Round 3,
**everyone has facilitated once and taken minutes once.** That is the outcome this
mission must produce; if it did not happen, the mission did not happen.

**Version A (10 min):** sensei demonstrates Round 1 live and shows a finished segment —
**a demonstration only: no rotation occurs, and it is not equivalent to practice.**
**Version B (20 min):** a deliberately compressed schedule — Phase 0 = **3** ·
Phase 1 = **3** (read-through tightened) · Phase 2 = **4** (log tightened) · **two
4-minute rounds = 8** · Debrief (Phase 4) = **2** → **20**. The rounds are half the
normal 7 minutes; **the normal rounds do not fit Version B** — phases and rounds are
compressed on purpose, not spare time.
**Honest limit:** two rounds cannot seat all three facilitators — one shinobi's
facilitator turn is skipped in Version B, and their rotation completes at the graded
FA's Part B (where your teacher assigns facilitator and note-taker anyway). Version B
does **not** achieve full rotation; that is stated, not hidden. **The normal session is
all 35 minutes below.**

---

## 🥷 PHASE 0 — Briefing (3 min)

**The council law:** a project team meets, decides, assigns, and **documents** — or the
meeting evaporates. SG26's competency is two-sided: *contribute to a shared codebase*
(Part A — you already know this) and *conduct a team meeting using a video conferencing
tool and document the discussion* (Part B — today's practice).

**Set up (Operator, 1 min):** VS Code → open your squad's practice folder → **New File**
→ `council_minutes.txt` → paste the shell (Navigator dictates, Operator types):

```text
COUNCIL MINUTES — squad: ____________

Round 1 — facilitator: ________  note-taker: ________
Agenda:
Key discussion points:
Decisions:
Assigned tasks (member / task / deadline):

Round 2 — facilitator: ________  note-taker: ________
Agenda:
Key discussion points:
Decisions:
Assigned tasks (member / task / deadline):

Round 3 — facilitator: ________  note-taker: ________
Agenda:
Key discussion points:
Decisions:
Assigned tasks (member / task / deadline):
```

**🎯 PREDICT (Scout, before Round 1):** the hardest facilitator duty will be
`________________` (time keeping / drawing out quiet voices / forcing decisions) —
because `________________________________`.

---

## 🥷 PHASE 1 — The roles, out loud (4 min)

**Navigator reads the three roles above verbatim.** Each shinobi says one sentence:
*what I will do as facilitator.* (A: `____________` B: `____________` C: `____________`)

**The agenda every round uses (fixed today, so the roles carry the weight):**
1. Progress since last round — each member, one line.
2. One blocker or risk — named, not vague.
3. Next task assignment — **member / task / deadline** (a date, not "soon").
4. Facilitator read-back: decisions and tasks, confirmed by the member who owns them.

**Evidence (Phase 1):** names slotted into the Round 1 header of
`council_minutes.txt`: facilitator `____` note-taker `____` ☐

---

## 🥷 PHASE 2 — Read the change log before you meet (5 min)

**Why first:** SG26's Part A ends with *document contributions — review the commit
history and identify each member's contributions.* A council that reads its evidence
walks in knowing where to look. **This is interpretation, not bookkeeping: nobody runs
Git commands, and nobody counts commits for a score.**

**The sample log (fictional practice data — the messages are what matters):**

```text
9c1f2ad  Maya    fix: hero dialogue overlay no longer blocks the HUD      merged main
44ba7e0  Ravi    docs: meeting-minutes template added to /docs           merged main
b03d915  Maya    feat: Slime speed now reads from game_config            awaiting review
18e5c02  Ravi    test: two cases for the dialog overlay fix              merged main
71aa3f8  Lian    refactor: extract dialog helper (review comments fixed)  merged main
```

**Interpret (Scout + everyone, write answers in your head first):**

1. Whose work is **integrated** (already in the main line)? `________________`
2. Whose work is **waiting for a reviewer** — and what should the council ask about it?
   `________________________________________________`
3. Which entry shows **review actually changing the code** (a comment led to a fix)?
   `________________`
4. One question this log raises that the council should put on the agenda:
   `________________________________________________`

**Check (Navigator reads the source's intent aloud):** *review changes, integrate and
test, document contributions* — the log is where a team **inspects** its own work
before deciding anything. It is not a leaderboard.

---

## 🥷 PHASE 3 — Three rounds, three facilitators, three note-takers (21 min)

**One round = 7 minutes, exactly.** Navigator times it aloud:

| Minute | Who | What happens |
| --- | --- | --- |
| 0:00–0:30 | Facilitator | Opens with the four-point agenda, names the note-taker |
| 0:30–4:30 | All three | Discussion: progress (one line each) → blocker → next task |
| 4:30–6:00 | Note-taker + Operator | Note-taker reads back **decisions** and **assigned tasks (member / task / deadline)** — members confirm while the Operator types the segment |
| 6:00–7:00 | Facilitator | Closes; roles rotate for the next round; Operator saves (`Ctrl+S`) |

**Round 1 — facilitator A, note-taker B** (seats per the rotation table):
- 🎯 PREDICT: this round will run out of time? ☐ yes ☐ no
- Minutes segment written: ☐ agenda ☐ key discussion points ☐ decisions ☐ tasks with
  member / task / deadline
- **Swap:** B becomes facilitator, C note-taker, A participant.

**Round 2 — facilitator B, note-taker C:**
- 🎯 PREDICT: the blocker line will be more specific than Round 1's? ☐ yes ☐ no
- Minutes segment written (same four fields): ☐ ☐ ☐ ☐
- **Swap:** C becomes facilitator, A note-taker, B participant.

**Round 3 — facilitator C, note-taker A:**
- 🎯 PREDICT: decisions will read back faster now that the shell is familiar? ☐ yes ☐ no
- Minutes segment written (same four fields): ☐ ☐ ☐ ☐

**If a round stalls:** the 90-second hand-up rule applies to *squad friction* — the
facilitator's job is to move the agenda anyway. Rescue: 🛟 a silent participant gets
called by name by the facilitator (that *is* the skill); 🛟 no decision forming — the
facilitator proposes one and asks for objection; 🛟 time blown — facilitator cuts to the
task-assignment line and closes honestly.

---

## 🥷 PHASE 4 — Evidence & the graded FA preview (2 min)

**Evidence (Scout) — all boxes, or the training is incomplete:**

| # | Check | Confirmed |
| --- | --- | --- |
| 1 | Three round segments in `council_minutes.txt` — **three different note-takers' names** | ☐ |
| 2 | Every segment has all four fields (agenda · discussion · decisions · tasks with member/task/deadline) | ☐ |
| 3 | Every shinobi's name appears **once as facilitator and once as note-taker** | ☐ |
| 4 | Change-log interpretation: all four answers given | ☐ |
| 5 | No Git commands were run (this was a meeting, not a merge) | ☐ |

**The graded FA — what changes when the score is real (source SG26, 50 minutes):**

| Today (practice) | The graded FA — *Code Together, Build Together* |
| --- | --- |
| Fictional sample log | **Part A — GitHub, on your ongoing working project:** update the repository with identified features · share/contribute code through your usual workflow · review changes with constructive feedback · integrate and test · **document contributions from the history** |
| Minutes shell on disk | **Part B — Google Meet:** team lead prepares the agenda, assigns facilitator/note-taker/participants, schedules the Meet → facilitator conducts (goals, assignments, progress, deadlines, challenges) → note-taker records into a **shared Google Doc** → facilitator confirms responsibilities |
| Your practice folder | **Submission:** a shared folder named `sectionGroupNoTeamCollaboration` with the outputs, **meeting proof** (screenshots/attendees), the **minutes doc incl. the scheduled Calendar invitation**, the **task list (members + deadlines)**, and the final reflection |
| — | **Rubric:** Proper use of tool · Collaboration & participation · Quality of output/documentation · Professionalism — GitHub column 30/25/30/15, Meet column 25/25/30/20 (100% each) |

**Two things your teacher confirms before the FA runs** (not yours to solve): whether
the campus GitHub/Meet accounts and connectivity are ready, and whether your ongoing
project repository exists on that day's timeline. Today's minutes skill is yours
either way.

**Predict check (Phase 0 guesses):** hardest facilitator duty was: ______ (matched ☐) ·
Round 3 read-back was faster: ☐ yes ☐ no
**Training complete:** ________  **Sensei stamp:** ________

---

**Teacher preparation:** `teacher/mission_e3_teacher_prep.md`
**Source alignment (SG26 → this scroll):** `teacher/mission_e3_sg26_alignment.md`
