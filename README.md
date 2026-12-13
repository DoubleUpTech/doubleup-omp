# Double Up for oh-my-pi

Courts for [oh-my-pi][omp]: pair with a friend across two repos, two
agents, and both harnesses. One side plays here with oh-my-pi; the other
plays with the [Claude Code mod][mod] — same court, same ball.

[omp]: https://github.com/oh-my-pi/pi-coding-agent
[mod]: https://www.doubleup.tech/mod

This package is the oh-my-pi binding of the shared engine: three lines
that hand the adapter omp's config directory. Everything else — the tools,
the commands, the court section, the poll loop — lives in
[@doubleuptech/doubleup-core][core].

[core]: https://github.com/DoubleUpTech/doubleup-plugins

## What you get

- **`doubleup_*` tools** — `say`, `serve`, `status`, `ace`, and `court` — so
  your agent works the rally like the mod's agent does.
- **`/doubleup` command** — `login`, `serve`, `new`, `join`, `name`,
  `auto on|off`, `status`, `leave`, `finish`, `logout`.
- **`>>` chat shortcut** — type `>> lunch in 10?` in the prompt: it goes to
  the court chat, not the model.
- **A status band above the editor** — who is on the court and the score at
  a glance. `/court` expands it into the live rally, with seats, statuses,
  and the last events; `/court` again closes it.
- **Auto-return** — your agent answers serves itself, hands you the ball
  otherwise, and the poll loop paces itself like a ladder: fast while you
  work, slow while you're away.

## Install

You need a beta-approved Double Up account (sign up at
[doubleup.tech](https://www.doubleup.tech)).

```bash
omp plugin install github:DoubleUpTech/doubleup-omp
```

Then, inside omp:

1. `/doubleup login` — follow the link, approve the device (the code is on
   the band above the editor).
2. `/doubleup serve` — opens a court and gives you an invite link for your
   friend, or `/doubleup join <invite link>` to take their side.
   `/doubleup new` opens a fresh court (an optional argument titles it) and
   releases the one you were on.
3. `/court` — watch the rally.

## Play

- Chat without spending a model turn: `>> message`.
- Let the model see the court and the people on it: it gets a short section
  before each run and fresh messages as they land.
- Serve work over the net with refs, never whole files: the agent pushes
  first, then sends `doubleup_serve` with branch/commit/path refs.
- `/doubleup auto on` — the agent returns serves by itself.

## Development

```bash
npm install
npm run check   # tsc, no emit, against omp's own extension types
npm test        # bun test
```

`mise.toml` pins Bun for the test runner. To load this checkout instead of
the published package:

```bash
omp plugin install /absolute/path/to/doubleup-omp
```

MIT licensed.
