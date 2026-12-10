# Applied AI for Automation & Decision Support · course site and LMS

DICT Region X ICT Academy webinar, 11 December 2026, facilitated by Engr. Ronelle Pabellan (Serial Disruptors).
Served from the `aai/` folder of the DPE LMS site (nelle3549.github.io/dpe/aai/). It is a fork of the Digital Productivity Essentials LMS (`nelle3549/dpe`) and uses the
same Supabase project: its class has its own join code, its activity ids start with `aai`, and rows keyed by topic
id alone carry the `aai:` prefix (`ns` in `app/config.js`).

| Path | What |
|---|---|
| `index.html`, `app/` | The LMS: registration, topics, activity pages, facilitator presenter and results |
| `course/` | The 10 topic decks and images (copied from Google Drive by `tools/sync.py`) |
| `course/p/` | Participant copies of the decks, without speaker notes, answer reveals or right-answer markers |
| `activities/` | Activity pages per topic (questions only; answer keys are stored only in the database) |
| `tools/sync.py` | Refresh `course/`, `activities/` and `app/catalog.js` from Drive and stamp `?v=` versions (run before every push) |
| `tools/keys_sql.py` | SQL to load the answer keys from Drive into Supabase |

Source of truth: Google Drive, `DICT - Applied AI Webinar (Dec 11)/Decks` and `LMS/`. Photos from Unsplash.
