# Dossier, a job application tracker

Every job you apply to is a card, and every stage is a folder. Drag a card from "Applied" to "Interview" and it is saved.

**All my projects:** [reda-bouich.vercel.app](https://reda-bouich.vercel.app/)

![The board with five folders](docs/board.png)

## What it does

- Add, edit and delete jobs, with a link, a date and notes
- Drag cards between five stages: To apply, Applied, Interview, Offer, Rejected
- Fills in the date when a job moves to "Applied"
- Tells you which applications have had no answer for 7 days, so you can follow up
- Search by company, job title or city
- If a move cannot be saved, the card goes back and the app says why

![Dragging a card to another folder](docs/drag.png)

## Built with

| Part | Tools |
| --- | --- |
| Front end | React 19, Vite, Tailwind CSS 4, dnd-kit |
| API | Node, Express 5 |
| Database | MongoDB with Mongoose |

## Run it

You need Node 20.19 or newer, and MongoDB running on your computer.

```
npm run setup
npm run seed
npm run dev
```

Then open http://localhost:5173. `npm run seed` adds a few sample jobs, and only if the board is empty.

To use another database or port, copy `server/.env.example` to `server/.env` and change the values.

Run the API tests with `npm test`. They use a separate database called `dossier_test`.

## API

| Method | Address | What it does |
| --- | --- | --- |
| GET | /api/jobs | List all jobs, newest first |
| POST | /api/jobs | Add a job |
| PATCH | /api/jobs/:id | Change some fields of a job |
| DELETE | /api/jobs/:id | Delete a job |

There is no login yet, so the API only listens on your own computer.
