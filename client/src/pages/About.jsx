import { Link } from "react-router";

// About sayfası giriş istemez: Riven'ı henüz tanımayan biri de okuyabilsin.
// Seviye kuralları burada sayı sayı yazılmaz, çünkü seviye tablosu tek yerde (server/levels.js) durur.

const STEPS = [
  {
    title: "Choose your tasks",
    text: "Pick small things you want to do every day, like studying for an hour or moving for 30 minutes.",
  },
  {
    title: "Check in every day",
    text: "When you finish a task, check it off. Check-ins only count for today, so you can't fill in past days later.",
  },
  {
    title: "Stay consistent, level up",
    text: "Each level has a period. If you were consistent enough by the end of it, you reach the next level.",
  },
];

const FEATURES = [
  {
    title: "Levels and badges",
    text: "Ten levels, each with its own badge. Higher levels ask for more tasks, longer periods and more consistency.",
  },
  {
    title: "No punishment",
    text: "If a period goes badly, you don't lose your level. A new period simply starts with the same tasks.",
  },
  {
    title: "Friends and leaderboard",
    text: "Add friends by username and see who is the most consistent on a leaderboard that only shows you and your friends.",
  },
  {
    title: "Weekly preparedness task",
    text: "Every Monday a new disaster preparedness task appears, based on official sources. Write what you learned and keep it in your profile.",
  },
];

// Rozet sırası: hepsini göstermek yerine her renk basamağından birer tane.
const BADGE_LEVELS = [1, 3, 5, 7, 9, 10];

export default function About() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="text-4xl font-bold">Riven</h1>
      <p className="mt-3 text-lg text-muted">
        A gamified habit app for disaster preparedness and social awareness. Build daily habits,
        stay consistent and level up.
      </p>

      <div className="mt-8 flex flex-wrap items-end gap-3">
        {BADGE_LEVELS.map((level) => (
          <img
            key={level}
            src={`/levels/level-${level}.svg`}
            alt={`Level ${level} badge`}
            className="h-16 w-16"
          />
        ))}
      </div>

      <section className="mt-12">
        <h2 className="text-2xl font-bold">Why Riven?</h2>
        <p className="mt-3 text-muted">
          Big goals are reached with small steps repeated every day. Riven doesn't reward one great
          day, it rewards consistency. Turning habits into levels makes progress visible and gives
          you a reason to come back tomorrow.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold">How it works</h2>
        <ol className="mt-4 space-y-4">
          {STEPS.map((step, index) => (
            <li key={step.title} className="flex gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent font-bold text-text">
                {index + 1}
              </span>
              <div>
                <h3 className="font-bold">{step.title}</h3>
                <p className="text-muted">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold">Features</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {FEATURES.map((feature) => (
            <div key={feature.title} className="rounded-lg border border-line bg-surface p-4">
              <h3 className="font-bold">{feature.title}</h3>
              <p className="mt-1 text-sm text-muted">{feature.text}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-12 flex flex-wrap gap-3">
        <Link
          to="/register"
          className="rounded-lg bg-accent px-5 py-2 font-bold text-text hover:bg-accent-hover"
        >
          Get started
        </Link>
        <Link
          to="/login"
          className="rounded-lg border border-line bg-surface-2 px-5 py-2 font-bold hover:bg-surface"
        >
          Log in
        </Link>
      </div>

      <p className="mt-16 text-sm text-muted">
        Riven was built by Alper, Fırat and Arda for the Web Application Development course.
      </p>
    </main>
  );
}
