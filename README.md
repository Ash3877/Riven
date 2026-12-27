# Riven

A gamified habit app for disaster preparedness and social awareness. Set your daily tasks, check in every day, stay consistent and level up, while a weekly preparedness task based on official sources turns what you know into what you do.

Built by Alper, Fırat and Arda for the "Web Application Development" course.

## Features

- **Daily tasks and check-ins:** you can only check in for today, so past days can't be filled in later.
- **10 levels with badges:** each level has a period (7-21 days) and a required consistency rate (70-90%). Higher levels ask for more tasks. If a period goes badly you keep your level and a new period starts.
- **Friends and leaderboard:** add friends by username; the leaderboard shows only you and your accepted friends.
- **Celebration:** a short confetti animation when all of today's tasks are checked in.
- **Weekly preparedness task:** every Monday a new disaster preparedness task appears, based on official sources (e-Devlet, Ready.gov, WHO). You write what you learned to complete it.
- **Extra tasks:** two optional social responsibility actions every day (for example "Throw away less food"), based on UN ActNow, WHO and Ready.gov. They don't affect your level.
- **Awareness days:** on international days such as World Water Day or the International Day for Disaster Risk Reduction, a card with information and its source appears on the Today page.
- **Profile:** stats (check-ins, current and longest streak, completed tasks), 10 achievements and a "What I learned" list.
- **Remember me:** you stay logged in for 30 days, even after closing the browser.
- **Demo mode:** a small panel to move time forward and jump between levels during a presentation.

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, React Router, Tailwind CSS |
| Backend | Node.js, Express |
| Database | SQLite through Node's built-in `node:sqlite` module |
| Other | `bcryptjs` (password hashing), `cookie-parser` (session cookie) |

JavaScript only (ES modules). SQL queries are written by hand with `?` parameters.

## Requirements

- [Node.js](https://nodejs.org) 22.13 or newer (we use 26)
- [Git](https://git-scm.com)

## Setup

Only needed once.

```
git clone https://github.com/Ash3877/Riven.git
cd Riven

cd server
npm install

cd ../client
npm install
```

The database (`server/riven.db`) is created automatically the first time the server starts.

## Running for presentation

One terminal and one address.

```
cd client
npm run build

cd ../server
npm run seed
npm run demo
```

Then open http://localhost:3000.

- `npm run build` compiles the React app into `client/dist`. Express serves this folder.
- `npm run seed` deletes all records and fills the database with sample data. Old sessions are deleted too, so log in again after seeding.
- `npm run demo` starts the server in demo mode. To start without demo mode, use `npm start`.

### Sample accounts

All sample accounts use the password `riven123`.

| Username | Description |
|---|---|
| `demo` | Level 2, last day of the period with 10 / 14 check-ins (one more check-in passes the level). Has friends, one incoming request, two "What I learned" entries and a few completed extra tasks. |
| `zeynep`, `kerem`, `elif` | Friends of `demo` at different levels |
| `mert` | Sent a friend request to `demo` |

### Demo panel

In demo mode a panel appears in the bottom right corner of every page after login:

- **+1 day / +7 days:** moves "today" forward. Periods end, levels change and a new weekly task appears exactly as they would in real time.
- **Go to level:** moves the logged-in user to a higher level and adds the tasks that level needs.
- **Next awareness day:** jumps to the next awareness day so its card can be shown. This can move time forward by months, so the current period will end without check-ins. Use it last.

The time shift is kept in memory, so restarting the server returns to the real date. Run `npm run seed` to start over.

### Presentation flow

1. Log in as `demo` / `riven123`.
2. Check in both tasks: 12 / 14 check-ins, which meets the 75% requirement, and the celebration appears.
3. Complete the weekly preparedness task and one of the extra tasks.
4. Open the Profile: the new answer is under "What I learned", and the stats and achievements have changed.
5. Back on Today, press **+1 day**: the period ends, "Congratulations!" appears and the user reaches level 3.
6. Level 3 needs 3 tasks, so add a new task. The new period starts right away.
7. Use **Go to level 6** to show a higher level and its badge.
8. Show the Friends page (leaderboard, incoming request) and the About page.
9. Finally, press **Next awareness day** to show an awareness day card.

## Running during development

Two terminals.

Terminal 1, Express API:
```
cd server
npm run dev
```

Terminal 2, React:
```
cd client
npm run dev
```

Then open http://localhost:5173. Vite forwards `/api` requests to Express on port 3000. Both restart automatically when code is saved.

## Project structure

```
server/
  index.js          starts Express, connects the route files, serves client/dist
  db.js             opens the SQLite database and runs schema.sql
  schema.sql        tables: users, sessions, tasks, completions, friendships, social_completions
  auth.js           requireLogin middleware (checks the session cookie)
  dates.js          today's date in Europe/Istanbul time (plus the demo shift)
  levels.js         level table and end-of-period check
  socialTasks.js    weekly tasks, awareness days and extra tasks with their sources
  seed.js           sample data
  routes/           account, tasks, friends, social, demo (demo only in demo mode)
client/
  public/levels/    level badges (SVG)
  src/api.js        small fetch helper
  src/App.jsx       page routes
  src/pages/        Login, Register, Tutorial, Today, Friends, Profile, About
  src/components/   Layout, Button, Input, ErrorMessage, LevelBadge, DemoPanel
```

## How it works

- **Sessions:** on login the server creates a random token, stores it in the `sessions` table and sends it in an `httpOnly` cookie. Passwords are hashed with bcrypt and never returned.
- **Dates:** the server decides what "today" is, never the browser. Dates are stored as `YYYY-MM-DD` text in Europe/Istanbul time.
- **Levels:** there is no background job. Every request to the today, task and check-in endpoints first checks whether the current period has ended and updates the level if needed.
- **Nothing is stored twice:** progress, total check-ins, streaks, leaderboard order and achievements are calculated from the `completions` table when needed.

## Team

| | Area |
|---|---|
| Alper | Accounts, login and sessions, profile, tutorial, About page, badges, content of the social tasks |
| Fırat | Tasks and check-ins, levels, demo mode, weekly task API, Today page, sample data |
| Arda | Friends and leaderboard, shared design and components, dark theme |
