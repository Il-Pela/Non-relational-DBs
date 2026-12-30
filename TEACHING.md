# Teacher guide

## Where things are

| Folder or file | What it holds |
|---|---|
| `course.yaml` | Year, teacher, colours, modules and hours |
| `modules/<id>/slides.md` | Slides in Markdown, with speaker notes in comments |
| `modules/<id>/demos/` | Interactive demos: single HTML files that work offline |
| `modules/<id>/exercise/` | `README.md` for students, `exercise.yaml` for the checks, starter files |
| `theme/course.css` | The look of the slides |
| `modules/<id>/app/` | The ready-made app of a database module. Students don't touch it |
| `instructor/` | Quizzes and solutions. **Ignored by Git**, so students never get them. Keep a backup |
| `dist/` | Built slides (HTML and PDF). Also ignored by Git |

## Commands

| Command | What it does |
|---|---|
| `npm install` | Once, before the first build |
| `npm run build` | Build the HTML slides into `dist/` |
| `npm run pdf` | Build HTML and PDF (needs Chrome or Edge) |
| `npm start` | Open slides and demos at `http://localhost:8080` |
| `npm run quiz 01` | Turn a quiz into a script that creates a Google Form |
| `npm run check 01` | Run the student check |
| `npm run db redis` | Start one database and stop the others |
| `npm run cli redis` | Open the console of a database |
| `npm run app 02` | Start the app of a module at `http://localhost:3000` |

In the HTML slides, press **P** for speaker notes and **F** for full screen.

## Before the first lesson

1. Merge this work into `main`, because students copy the default branch.
2. On GitHub: **Settings**, **General**, tick **Template repository**.
3. Make a copy yourself, open a codespace on the school network and type `npm run hello`.
4. Ask students to create a GitHub account at home.

## A new year

Change `year` in `course.yaml` and run `npm run build`.

## Rules for new modules

- **Students only write queries.** The app is ready. List the files they edit in `student_files`; in the database modules these hold only queries. See `modules/02-redis/exercise/queries`: one command per line, `#` for notes, `{user}` for values from the app.
- Every exercise has the same steps: run it, change it, write it, and an optional extra.
- Every deck ends with a `# Sources` slide. On the slides, cite with `<div class="src">[1]</div>`. The build stops if a cited source is missing or a listed one is never used.
- Every slide has speaker notes in a `<!-- comment -->`, with the minutes, what to say, questions with their answers, and common problems. The build stops if a slide has none.
- Use plain English and one idea per slide.

To add a module: create `modules/<id>/`, set its `status` to `ready` in `course.yaml` and, for a database, add a service with a matching profile to `docker-compose.yml`.

## Checks in exercise.yaml

| Type | Passes when |
|---|---|
| `field` | A value in a JSON or YAML file `equals`, is `not`, has `length`, or is `one_of` |
| `min_lines` | A text file has at least `count` lines |
| `redis_ping` | Redis answers |
| `redis_query` | A student's `.redis` file gives the right result on test data: `before` prepares it, `then` is an extra command to look at, `clean` and `after` tidy up |
| `committed` | The files have no uncommitted changes |
| `pushed` | Every commit is on GitHub |
