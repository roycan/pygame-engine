# 🌀 RogueEdu — C-RANK MISSION · SG27: The Broken Lab

*(C-Rank Mission · SG27 Workshop · Grade 9 CS · VS Code Scroll · 35 minutes + a separate 40-minute graded session · no Git, no engine, no accounts)*

> **SG27 companion workshop —** one class is doing too much. It walks, plays music, and
> calculates taxes — a Swiss Army knife pretending to be a toolbox. Today you learn the
> one design rule that kills that mess (**SRP**), practice the architect's sketch, and
> meet the **graded** lab-software refactor you will personally deliver next session —
> on your own machine, in your own file, with all 40 of its minutes intact.

*One class, one job. Sketch the split now; build it when the score is real.*

![The squad — three shinobi, one mission](3-shinobi-squad.png)

**Name:** ______________________ **Squad:** ______ **My shinobi role:** ______________ **Machine:** ______

**Sensei-prepared before today:** nothing to receive — the starter code is printed
inside this scroll; you copy it into your own file. **Everything runs offline in VS Code.**
No Git, no GitHub, no accounts, no engine — **no chakra check today.** Your evidence is
the Class-Headers sketch, the job-identification answers, and the Activity 2 briefing
checklist.

**Purpose first:**
- **Concept:** the **Single Responsibility Principle** — *one class, one job, one reason
  to change* (SG27 §1.2) — plus its three vocabulary words: refactoring, maintainability,
  code smell (§1.3).
- **Predict:** Scout calls it before every read — how many jobs does *this* class hold?
- **Action:** diagnose the Swiss-Army classes, sketch the split (Class Headers), then
  pre-read the graded lab script and name its three jobs.
- **Observe:** the same methods, redistributed — every proposed class owns exactly one
  of the original's jobs; nothing else changes.
- **Explain:** why splitting *fragility* is the point — a change to alerts must never
  be able to break sensors.

**Why this order (SG24 → … → SG27):** refactoring taught you to change shape
without changing behavior. SRP tells you **where the cuts go** when the shape itself is
wrong.

**Village laws (carried):**
1. **Predict before you run.** A wrong prediction is information, not failure.
2. **One change at a time.** Then look and confirm.
3. After **90 seconds** stuck → raise your hand. That's the rule, not defeat.
4. **Write your evidence. Evidence is your rank.**

**New laws for this mission:**
- **The sketch is the deliverable today** — Class Headers, not finished classes. The
  source's own Activity 1 asks only for the sketch so you think *architecture*, not
  syntax (SG27 teacher note).
- **The graded run is individual.** Next session's Activity 2 is your own refactor on
  your own machine — the Operator seat does not type your design for you.
- **No class keeps two jobs.** Not in the sketch, not in the graded run.

---

## 🥷 Your Squad — the keyboard rotates at every turn

| Shinobi | Duty today |
| --- | --- |
| **Navigator** | Reads each step aloud from this scroll, verbatim; calls the turn changes |
| **Operator** | Hands on the keyboard **for the current phase only** — creates the practice file, types exactly what the scroll says |
| **Scout** | Predicts **before every read**, counts jobs before anyone else, fills the evidence table |

**The rotation law — read this twice.** Roles are *seats, not cells*: the keyboard
rotates **at every phase line**. All three shinobi diagnose, sketch, and brief.

**Version A (10 min):** sensei demonstrates Phase 1 (SOLID → SRP → the Robot split) on
the projector — **a demonstration only: no sketch, no practice; not equivalent to the
mission.** **Version B (20 min):** Phases 0, 1, 3, 4 (3 + 9 + 5 + 3 = 20) — Phase 2's
guided Class-Headers practice is **skipped**; the source itself calls Activity 1 an
*unsupervised* task, so your sketch becomes your own 10-minute opener before the graded
session. That gap is stated, not hidden. **The normal session is all 35 minutes below.**

---

## 🥷 PHASE 0 — Briefing & the first prediction (3 min)

**The analogy (SG27 Introduction):** ever tried to eat dinner with a **Swiss Army
knife** 🔪? Tiny fork, tiny knife, tiny spoon — okay in an emergency, wrong for a real
meal. In code, the "Swiss Army Knife" class is one giant block that tries to do
everything. This module's promise: stop being a coder, start being a **Software
Architect** — programs that are easy to read, easy to fix, built to last.

**🎯 PREDICT (Scout):** a class that logs in users, uploads photos, *and* manages
friends has `____` jobs — and when the photo feature breaks, the login code is
`________________` (safe / also at risk) — because `________________________________`.

---

## 🥷 PHASE 1 — SOLID, then the one rule we master (10 min)

**SOLID (SG27 §1.1) — five golden rules, one mnemonic:**

| Letter | Principle | One line |
| --- | --- | --- |
| **S** | Single Responsibility | Each class has only one job / reason to change |
| **O** | Open/Closed | Open for extension, closed for modification |
| **L** | Liskov Substitution | A child class stands in for its parent without breaking things |
| **I** | Interface Segregation | Many small specific interfaces beat one giant one |
| **D** | Dependency Inversion | High-level code depends on blueprints, not details |

*Do not panic about the big words — today we master the **S**. Know it's part of a
famous team.*

**The rule (§1.2):** **One Class = One Job** — *a class should have one, and only one,
reason to change.* A "reason to change" is a real trigger: if authentication rules
change, only the authentication logic should be touched. When one class wears UI +
database + security at once, any change in one area risks breaking the others.

**The pattern (source's own code):**

```py
# ❌ POOR DESIGN: the "Swiss Army Knife" class
class Robot:
    def walk(self): pass
    def play_music(self): pass
    def calculate_taxes(self): pass

# ✅ SRP DESIGN: the "Specialist" classes
class Locomotive:
    def walk(self): pass

class AudioPlayer:
    def play_music(self): pass

class TaxCalculator:
    def calculate_taxes(self): pass
```

**Why the knife is poor (§1.2):** *tight coupling & fragility* — editing one feature
risks breaking an unrelated one; *difficult testing & maintenance* — testing one giant
class means juggling all its subsystems. **Why specialists win:** *separation of
concerns* — each class owns one task; *maintainability & testability* — you can modify
or test `TaxCalculator` in isolation without touching locomotion.

**🎯 PREDICT:** if `play_music` gains a bug, which specialist classes stay untouched?
`________________` — (all of them is the SRP promise — say it aloud).

---

## 🥷 PHASE 2 — Activity 1 practice: diagnose and sketch (12 min)

**The source's Activity 1 (20-min task, done guided today):** read the messy program,
identify the different **reasons to change** (responsibilities), and on your submission
sheet **list the three new classes** you would create. Only the **Class Headers** — the
architecture, not the syntax.

**The messy file (Operator creates `messy_social_media.py`):**

```py
# 📂 Messy_Social_Media.py
# ⚠️ WARNING: This code violates the Single Responsibility Principle (SRP)!

class User:
    """This class is trying to be the entire App at once.
    It handles:
      1. Account Security (Auth)
      2. Content Management (Photos)
      3. Social Networking (Friends)"""

    def __init__(self, username, password):
        self.username = username
        self.password = password
        self.friends_list = []
        self.gallery = []

    # --- JOB 1: ACCOUNT SECURITY ---
    def login(self, entered_password):
        if entered_password == self.password:
            print(f"✅ {self.username} logged in successfully.")
            return True
        else:
            print("❌ Invalid password!")
            return False

    # --- JOB 2: CONTENT MANAGEMENT ---
    def upload_photo(self, photo_name):
        print(f"📸 Uploading {photo_name} to the cloud...")
        self.gallery.append(photo_name)
        print(f"✨ {photo_name} is now live on your profile.")

    # --- JOB 3: SOCIAL NETWORKING ---
    def add_friend(self, friend_username):
        print(f"🤝 Sending friend request to {friend_username}...")
        self.friends_list.append(friend_username)
        print(f"👥 {friend_username} added to your friends list.")

# --- EXECUTION ---
user1 = User("StudentCoder99", "p@ssword123")
user1.login("p@ssword123")
user1.upload_photo("graduation_pic.png")
user1.add_friend("PythonGuru_01")
```

**Run it** (▶ Run Python File) so you have seen what the *behavior* is — the sketch
must not change any of these three behaviors.

**Individual sketch (every shinobi, 6 min) — Class Headers only:**

Write your three rows in this table — it **is** your submission sheet (the source's own
term for where the sketch goes; no separate file or platform).

| Old Class | Proposed New Class | Job Description |
| --- | --- | --- |
| `User` | | |
| `User` | | |
| `User` | | |

**Self-assessment (source's answer key — compare after your own attempt):**

| Old class | Proposed new class | Job description |
| --- | --- | --- |
| `User` | **`AuthManager`** | User authentication and account security (login credentials validation) |
| `User` | **`PhotoManager`** | Content upload and media gallery storage (`upload_photo`) |
| `User` | **`SocialManager`** | Social networking and friends connections (`add_friend`) |

*Your names may differ — what must match is the **split**: three classes, one job each,
all three behaviors still reachable from somewhere.*

**The three vocabulary words (§1.3) — write them in your own words:**
- **Refactoring:** improving the internal structure **without changing external
  behavior** ← the SG24 law, reused.
- **Maintainability:** how easy it is to modify the code to fix bugs or add features.
- **Code smell:** a surface indication that there might be a deeper design problem.
  *Name one smell you just read in `User`:* `________________`

---

## 🥷 PHASE 3 — Meet the graded mission: The Broken Science Lab (7 min)

**Next session — Activity 2, THE GRADED FORMATIVE ASSESSMENT (40 minutes, submit to
your LMS).** Individual work. Today you only pre-read it.

**The starter (Operator copies this into `broken_lab.py` — do not refactor it yet):**

```py
import time

class LabManager:
    """❌ THIS CLASS IS A 'SWISS ARMY KNIFE' (Violates SRP)
    It handles: 1. Sensor Reading, 2. File Saving, 3. Notifications"""

    def __init__(self, sensor_name):
        self.sensor_name = sensor_name

    def run_system(self):
        # Job 1: Sensor Logic
        print(f"🌡️ [Reading] Fetching data from {self.sensor_name}...")
        time.sleep(1)
        data = "24.5 C"
        # Job 2: File Storage Logic
        print(f"💾 [Saving] Writing '{data}' to lab_log.txt...")
        with open("lab_log.txt", "a") as f:
            f.write(f"Sensor: {self.sensor_name}, Reading: {data}\n")
        # Job 3: Notification Logic (The 'Fragile' Part)
        print(f"📧 [Emailing] Sending alert to teacher@school.edu...")
        # Imagine if the internet is down here—the whole system crashes!
        print("Done.")

# --- Execution ---
system = LabManager("Temperature_Probe_01")
system.run_system()
```

**🎯 PREDICT (before anyone counts):** `LabManager` holds `____` jobs. Name them:
1. `________________` 2. `________________` 3. `________________`

**The graded task (source, verbatim requirements):**
- **Identify** the three different jobs this class is currently doing.
- **Refactor** into three specialized classes: **`SensorReader`** (data),
  **`FileManager`** (logs), **`Notifier`** (alerts).
- **Standard:** *no single class contains logic for more than one responsibility.*
- **Pro tip (source):** try **composition** — a small `main` script that creates
  objects from the three new classes and makes them work together.
- **Sample output expectation:**

```text
Reading Sensor... [Success]
Saving to File... [Success]
Sending Email... [Success]
Refactor Status: SRP Compliant!
```

**The 20-point rubric (source) — know where the points live:**

| # | Criterion | Pts |
| --- | --- | --- |
| 1 | Code Functionality / Correctness — runs, expected results, requirements met | 8 |
| 2 | Code Efficiency & Logic — appropriate structures, no unnecessary repetition | 3 |
| 3 | Good Coding Practices — indentation, meaningful names, comments, consistent format | 3 |
| 4 | Debugging & Error Handling — identifies and fixes errors, resilient troubleshooting | 2 |
| 5 | Portfolio Update & Documentation — final output saved, documented, added to portfolio | 2 |
| 6 | Creativity & Problem-Solving (Bonus) — small enhancements or original approaches | 2 |

**Honest boundaries, said once:** 18 points are the standard criteria; 2 are bonus.
The situation is yours to keep — *if the school changes from email to SMS alerts, you
shouldn't have to touch the sensor or file-saving code* (source's words). And this
session does **not** grade you: the sketch and predictions above are practice; the
score attaches to next session's own-machine run.

---

## 🥷 PHASE 4 — Evidence & the rescue card (3 min)

**Evidence (Scout) — all boxes, or the training is incomplete:**

| # | Check | Confirmed |
| --- | --- | --- |
| 1 | SOLID's five letters named from memory (S is today's) | ☐ |
| 2 | `User` diagnosed: three jobs identified **before** the answer key | ☐ |
| 3 | My own Class-Headers rows written (three classes, one job each) | ☐ |
| 4 | `LabManager`'s three jobs named in my own words | ☐ |
| 5 | Activity 2 requirements + rubric read (40 min, individual, LMS) | ☐ |

🛟 **Rescue — "my three classes still share a variable":** shared *data* is fine —
composition is the pro tip; shared *responsibility* is not. Ask: if this behavior
changed tomorrow, which class would I open?
🛟 **Rescue — "the sample output doesn't match yet":** expected — you have not
refactored; that output belongs to the graded run.
🛟 **Rescue — stuck past 90 seconds:** hand up; the answer is always *one job, one
class*.

**Predict check (Phase 0 guesses):** `User` jobs were: ______ (matches answer key ☐) ·
`LabManager` jobs: ______
**Training complete:** ________  **Sensei stamp:** ________

---

**Teacher preparation:** `teacher/mission_e4_teacher_prep.md`
**Source alignment (SG27 → this scroll):** `teacher/mission_e4_sg27_alignment.md`
