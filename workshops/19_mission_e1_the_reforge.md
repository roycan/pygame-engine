# 🌀 RogueEdu — C-RANK MISSION · SG24: The Reforge

*(C-Rank Mission · SG24 Workshop · Grade 9 CS · VS Code Scroll · 35 minutes · no Git, no engine, no accounts)*

> **SG24 companion workshop —** a working program is a good start, but it can still be
> hard to read and harder to change. Today you improve a small canteen program **without
> changing what it does**, review a squadmate's code with the source's five questions, and
> then add a **new** requirement — clearly labeled as new.

*Change the structure. Keep the behavior. Then, only then, change the rules.*

![The squad — three shinobi, one mission](3-shinobi-squad.png)

**Name:** ______________________ **Squad:** ______ **My shinobi role:** ______________ **Machine:** ______

**Sensei-prepared before today:** nothing to receive — you work on your own copy of the
practice files you create below. **Everything runs offline in VS Code.** No Git commands,
no GitHub, no accounts, no engine — **no chakra check today.** Your evidence is the
before/after outputs, your review rows, and the four quick tests.

**Purpose first:**
- **Concept:** *refactoring* means changing the structure of existing code **without
  changing what it should do** (SG24 §1) — and a **new requirement** (like rejecting
  negative input) is a behavior change, which is a different act with a different name.
- **Predict:** Scout calls it before every run — same output, or different?
- **Action:** refactor → run → compare; review a partner's code; add the guard → re-test.
- **Observe:** the output stays `Total sales: 225` through Stage 1; Stage 2's guard makes
  new results (`ValueError` where you used to get a number).
- **Explain:** why Stage 1 is *refactoring* and Stage 2 is *not* — and how a reviewer's
  specific comments make code better than "your code is bad."

**The Reforge Law (two stages, never mixed):**
- **Stage 1 — behavior-preserving refactor:** the structure changes, the behavior must
  not. Evidence = the identical output **on this sample**, checked by running it.
- **Stage 2 — a new requirement:** SG24 §4 asks negative quantities and prices to be
  **rejected**. The source's own `before.py`/`after.py` do **not** do that — adding the
  guard **changes behavior on purpose**. You label it as a new requirement. You never
  call it behavior-preserving refactoring.

**Village laws (carried):**
1. **Predict before you run.** A wrong prediction is information, not failure.
2. **One change at a time.** Then look and confirm.
3. After **90 seconds** stuck → raise your hand. That's the rule, not defeat.
4. **Write your evidence. Evidence is your rank.**

**New laws for this mission:**
- **Same output, different shape.** If Stage 1 changes a single digit of the output, the
  reforge failed — undo and try again.
- **Reviews are personal.** Every shinobi writes their own review rows for a named
  partner's file. A squad cannot review on someone's behalf.
- **New requirement, new label.** Guard work is Stage 2 — announced, never smuggled in.

---

## 🥷 Your Squad — the keyboard rotates at every turn

| Shinobi | Duty today |
| --- | --- |
| **Navigator** | Reads each step aloud from this scroll, verbatim; calls the turn changes |
| **Operator** | Hands on the keyboard **for the current phase only** — types exactly what the scroll says, one change at a time |
| **Scout** | Predicts **before every run**, captures the outputs verbatim, fills the evidence table and the review rows |

**The rotation law — read this twice.** Roles are *seats, not cells*: the keyboard rotates
**at every phase line**. All three shinobi refactor, all three review, all three test.

**Your files (the folder rule):** everything today lives in **one practice folder** —
the squad's folder (shared squad computer) or your own (own computer). Beside the squad
reference files (`before.py`, `after.py`) sits **one `after_<your name>.py` per
shinobi** — *your* artifact, created at Phase 1's handoff; your reviewer opens **that**
file in Phase 2. **Reviews read a partner's file — nobody edits it.** On own computers,
open your partner's file by the method your sensei names — the source's own ILA leaves
"exchange programs" to your teacher too.

**Version A (10 min):** sensei demonstrates Phase 0 + Phase 1 on the projector —
**condensed: the scroll's phase budgets are student-typing time, not a demo schedule** —
and **a demonstration only: it is not equivalent to full hands-on practice.** Squads
still run the full mission another day. **Version B (20 min):** Phases 0, 1, 3, 4 condensed
(4 + 8 + 5 + 3 = 20) — the ILA preview (Phase 5) is read from the scroll on your own,
and that gap is honest: the individual review is practiced in the source's 30-minute
ILA instead.
**The normal session is all 35 minutes below.**

---

## 🥷 PHASE 0 — Briefing & the first prediction (4 min)

**What the source says refactoring is (SG24 §1):** *changing the structure of existing
code without changing what it should do.* Code that repeats takes more work to change;
unclear names hide mistakes. Grade 8 gave you functions — today you use them as a
reforging tool.

**Set up (Operator, 2 min):** VS Code → open your practice folder → **New File**
→ name it `before.py` (the squad's reference copy) → type exactly:

```py
water = 4 * 15
sandwich = 3 * 35
banana = 5 * 12
print("Total sales:", water + sandwich + banana)
```

**Run it** (▶ Run Python File). Expected:

```text
Total sales: 225
```

**🎯 PREDICT (Scout, before Phase 1):** I predict that after refactoring, the output will
be `____________________` — because `________________________________`.

**Evidence (Phase 0):** baseline output captured verbatim: `____________________`

---

## 🥷 PHASE 1 — Stage 1: the behavior-preserving refactor (10 min)

**The move:** give the repeated calculation a **name** (a function) and the data a
**home** (a list) — this is exactly SG24 §3's improved program. **New File** → `after.py`
(the squad's reference copy):

```py
def get_amount(quantity, price):
    return quantity * price

products = [
    ("Water", 4, 15),
    ("Sandwich", 3, 35),
    ("Banana", 5, 12),
]

total_sales = 0
for name, quantity, price in products:
    total_sales += get_amount(quantity, price)

print("Total sales:", total_sales)
```

**Run it.** Then answer the Stage-1 question honestly:

| Check | Result |
| --- | --- |
| Output line (verbatim) | `Total sales: ______` |
| Same as Phase 0? | ☐ identical ☐ different — if different, **STOP: undo your edit** |
| One word for what changed | structure ☐ behavior ☐ (pick one) |

**Why this counts as refactoring:** the *shape* changed (function + list + loop instead
of three copy-pasted lines), the *behavior* did not — the evidence is the identical
output, on this sample, not a promise. If the formula ever needs to change, you now edit **one** line instead of
three: that is modularity (SG24 §1).

**🎯 PREDICT:** if you changed `15` to `20` for Water only, the new total would be
`________` — run it to confirm: `________`, **then change `20` back to `15` and run
again: the Stage-1 record must stay `Total sales: 225`.**

**Handoff — your artifact (1 min):** every shinobi now owns their reviewable copy:
**File → Save As → `after_<your name>.py`** (own computer: Save As the copy you typed).
The reference `after.py` stays untouched — it is the squad's, not yours to rename.

---

## 🥷 PHASE 2 — Peer review: the five questions (8 min)

**What a review is (SG24 §2):** reading another person's program to find possible
problems and ways to improve it — **respectful and specific**. Instead of "your code is
bad," name the line and suggest a change.

**The rotation:** **A reviews B · B reviews C · C reviews A** — Scout writes the real
names: A `______` → B `______` → C `______` (each arrow means *reviews*).

**The five questions (SG24 §2, verbatim)** — Navigator reads them once; they are your
whole checklist:

1. Does the program give the correct total?
2. Are names meaningful?
3. Is there repeated logic that could be a function?
4. Does the program handle zero and negative values?
5. Are the changes easy for another student to understand?

**Reviewer's turn — three turns of 2 min, rotation order:** each reviewer opens the
partner's **`after_<partner name>.py`** (the handoff copy), **reads — never edits**, runs
it once, answers question 4 live (zero/negative: handled or not?), and writes their row
below. On a shared squad computer the keyboard follows the rotation; own computers: use
the exchange method your sensei named. Every row carries **two specific comments** — one
strength, one useful improvement — and **your initials**: this is *your* attributable
contribution; a squad stamp does not substitute.

| My review of (partner's file) | Strength (specific) | Useful improvement (specific) | My initials |
| --- | --- | --- | --- |
| `after_____.py` | | | |

**🎯 PREDICT (each turn, before you run their file):** will your partner's output also
be 225? ☐ yes ☐ no — then run it: `____________________`

**Honest note:** question 4 is where most reviews bite today — the source's
`get_amount(-1, 15)` returns `-15`, no error. That is not a Phase-1 bug to fix quietly;
it is **Stage 2's** work.

---

## 🥷 PHASE 3 — Stage 2: the NEW requirement, labeled (7 min)

**The new rule (SG24 §4):** *negative quantities or prices should be rejected in this
example.* The source's own `after.py` does not do that — so this is **not** refactoring.
It is a **new requirement**, and you announce it.

**Baseline fact (verified against the source):** `get_amount(-1, 15)` returns `-15` — no
error. 🎯 **PREDICT:** with the guard added, the same call will
`________________________________`.

**The change (Operator):** in the reference `after.py`, replace the function body with
the source's checked version — **only the function changes** (your `after_<name>.py`
stays unguarded: it is your Stage-1 record):

```py
def get_amount(quantity, price):
    if quantity < 0 or price < 0:
        raise ValueError("Quantity and price must not be negative")
    return quantity * price
```

**Run the source's four quick tests (SG24 §4) — add them one at a time as temporary
lines at the bottom of `after.py` (below the print), running the file after each:**

| # | Test | Prediction | Observed |
| --- | --- | --- | --- |
| 1 | `get_amount(0, 15)` | returns `____` | `____` |
| 2 | `get_amount(4, 15)` | returns `____` | `____` |
| 3 | `get_amount(-1, 15)` | `________________` | `________________` |
| 4 | `get_amount(4, -15)` | `________________` | `________________` |

**Expected observed values:** 0 · 60 · `ValueError: Quantity and price must not be
negative` · `ValueError: Quantity and price must not be negative`.

**The teach, said out loud:** Tests 1–2 passed **before** the guard too — the guard did
not break normal work. Tests 3–4 only behave this way **because of Stage 2**. Raising an
error helps the calling program recognize invalid input (a complete app might catch it
and ask the user again — SG24 §4).

**Reliability & efficiency (SG24 §4, 1 min):** reliability = behaves as expected for
normal *and unusual* input (zero → 0; empty list → guard before you divide by its
length). Efficiency = avoid unnecessary work: `after.py` visits each product **once** —
more complicated is not faster.

---

## 🥷 PHASE 4 — Stage check & the record (3 min)

**The two stages, restated (Navigator reads aloud):**
- Stage 1: structure changed, behavior proven identical → **refactoring** ✓
- Stage 2: behavior deliberately changed (negatives now rejected) → **new requirement** ✓
  — announced, tested, never called refactoring.

**Evidence (Scout) — all boxes, or the training is incomplete:**

| # | Check | Confirmed |
| --- | --- | --- |
| 1 | Phase 0 baseline output captured (225) | ☐ |
| 2 | Stage 1: `after.py` output **identical** to baseline | ☐ |
| 3 | Individual review rows written (2 specific comments, named partner, my initials) | ☐ |
| 4 | All four quick tests run; 3–4 raise `ValueError` | ☐ |
| 5 | Stage labels used correctly (no guard work called "refactoring") | ☐ |

---

## 🥷 PHASE 5 — What comes next: the source's ILA (3 min)

**The SG24 ILA (source-defined, 30 minutes, next session) — what will be asked:**
- **Each student** writes their own sales calculator for **at least three products**,
  saved as `before.py`.
- **Work in pairs** (the source's words) — locally, pairs = today's **A→B→C rotation**:
  every shinobi exchanges with exactly one partner, gives two specific comments, and
  receives two. (Today's Phase 2 rows are your rehearsal).
- **Refactor your pair's program to classes** — `after.py` — using **encapsulation** and
  **special dunder methods that allow operator overloading** (`__init__`, `__str__`,
  `__add__`). *The source's `oop_example.py` is your model — it will be on screen.*
- **Test both versions** with the same three normal products, compare totals; then test
  **zero quantity and a negative quantity using the checked function — the Phase 3
  guard; carry it into your ILA `after.py`** (the model's `__init__` runs the same
  check); record what happens; write a short explanation of one change that improved readability, reuse, or
  efficiency. Submit both versions, test results, and peer comments.

**Dunder scope — stated plainly:** writing dunders is **ILA work**, not today's work.
Today you met the three names (`__init__` builds the object, `__str__` prints it,
`__add__` lets `+` work on objects) — you do not practice them in this workshop. A
five-minute preview is not instruction in operator overloading, and this scroll does not
pretend otherwise.

**ILA rubric (source, 10 points):** Code Implementation **4** · Peer Review Comments
**2** · Testing & Error Handling **2** · Explanation & Reflection **2**.

**Predict check (Phase 0 guesses):** Stage 1 output was: ______ (same/different) ·
Stage 2 guard on −1 gave: `____________________`
**Training complete:** ________  **Sensei stamp:** ________

---

**Teacher preparation:** `teacher/mission_e1_teacher_prep.md`
**Source alignment (SG24 → this scroll):** `teacher/mission_e1_sg24_alignment.md`
