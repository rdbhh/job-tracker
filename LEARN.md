# How Dossier works

Read this with the code open next to it.

## The big picture

```
React (5173)  ->  Vite proxy  ->  Express (4000)  ->  Mongoose  ->  MongoDB (27017)
```

React never talks to MongoDB. It asks Express, and Express asks MongoDB.

## Follow one drag, from the mouse to the database

1. `client/src/components/Board.jsx`: you drop a card. `handleDragEnd` gets `over.id`, the folder's id, for example `applied`.
2. `client/src/App.jsx`: `moveJob` changes the card on screen at once, then calls the API. This is called an optimistic update.
3. `client/src/api.js`: `fetch` sends `PATCH /api/jobs/<id>` with `{ "status": "applied" }`.
4. `server/routes/jobRoutes.js`: the route picks the function `updateJob`.
5. `server/controllers/jobController.js`: it finds the job, changes it, adds today's date if it has none, and saves.
6. `server/models/Job.js`: Mongoose checks the rules before saving. A wrong status is refused.
7. The saved job comes back as JSON, and React puts it on the board.

If step 3, 4, 5 or 6 fails, `moveJob` puts the old card back and shows an error.

## The same ideas in Laravel

| Here | In Laravel |
| --- | --- |
| `routes/jobRoutes.js` | `routes/api.php` |
| `controllers/jobController.js` | a Controller |
| `models/Job.js` | a Model, plus the migration and validation rules |
| `Job.find()` | `Job::all()` |
| `Job.findById(id)` | `Job::find($id)` |
| status 422 with `errors` | what `$request->validate()` returns |

## MongoDB compared to MySQL

- A table is a **collection**, and a row is a **document**. A document looks like a JavaScript object.
- There are no migrations. The shape lives in the Mongoose schema.
- The id is `_id`, a long text such as `6769...`, not 1, 2, 3.

## Questions an interviewer could ask

Try to answer out loud before you look at the code.

1. Why does the card move before the server answers? What happens if the server says no?
2. Why does `pickFields` exist? What could someone send without it?
3. Why does the server check the data when the form could do it?
4. Why did you choose PATCH and not PUT?
5. What does the `proxy` in `vite.config.js` solve?

## Practice, from easy to hard

1. Add a "Salary" field: schema, controller, form and card.
2. Change the follow-up rule from 7 days to 10. Find the one place to edit.
3. Add a sort: newest first or by company name.
4. Add a `GET /api/jobs/stats` route that counts jobs per stage with `Job.aggregate`.
5. Empty `jobController.js` and rewrite it yourself until `npm test` passes.
6. Add register and login, so each person sees only their own jobs.
