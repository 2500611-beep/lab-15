<<<<<<< HEAD
# Part A — FocusBoard Sprint Board
**Name:** Laraib Aziz  
**Registration No:** 2500611  
**Course:** CS-301L — Full Stack Web Development Lab, Air University

## Run the project
1. Install Node.js (20 or newer).
2. Open this folder in VS Code.
3. Open Terminal in this folder.
4. Run `npm install`.
5. Run `npm run dev` and open the localhost URL shown by Vite.

## Lecture 15 features
- Frontend-only React application with Vite and `react-router-dom`.
- Fake REST API in `src/api/client.js`; every API method waits 300 ms and returns a Promise.
- `tasksApi.list` (GET), `get` (GET by id), `create` (POST), `update` (PUT), `patch` (PATCH), and `remove` (DELETE).
- API data is saved in browser localStorage. Validation errors use `ApiError` with status 400 and field errors; missing records use status 404.
- React Context shares tasks and request state across pages.
- Routes: `/` board, `/new` create task, `/task/:id` edit/delete, and `*` for the 404 page.
- Task fields: title, description, optional assignee, story points (1–13), and status (To do / Doing / Done).
- Controlled forms, client and API validation, loading/error/retry states, edit, delete, and PATCH status movement.
- Case-insensitive controlled search across all three columns; displays “No tasks match” when no result exists.
- Board progress is calculated from completed story points with `useMemo`.
- Responsive FocusBoard styling and sticky navigation header.

## GitHub class requirements (must be completed in your own GitHub account)
1. Create repository `2500611-sprint-board` and push this folder without `node_modules`.
2. Create a GitHub Project with columns `To do`, `Doing`, and `Done`.
3. Add at least these three user-story issues:
   - As a team member, I want to assign a task to a person so that ownership is clear.
   - As a team member, I want to search task titles so that I can find a card quickly.
   - As a team member, I want to edit, move, and delete tasks so that the sprint board stays current.
4. Move issues through the board while working. Show the Project board and the green check in the Actions tab to your instructor.
5. The workflow is `.github/workflows/ci.yml`; it runs `npm install` and `npm run build` on push and pull requests.

## Screenshots to capture yourself
Save genuine screenshots in a `screenshots` folder before final submission:
- `part-a-board.png` — full board with all three columns, story points, and assignees.
- `part-a-search.png` — search text entered and filtered cards visible (also capture the “No tasks match” state if possible).
- `part-a-new-task.png` — `/new` page and task form.
- `part-a-edit-task.png` — `/task/<id>` edit form, including Edit and Delete.
- `part-a-validation.png` — form showing validation errors.
- `part-a-github-project.png` — your real GitHub Project board with issues.
- `part-a-actions-green.png` — your real successful GitHub Actions run.

GitHub account screenshots and a real green Actions run cannot be generated locally; they appear after you push this project to your own repository.


### Separate task creation page
The board page does not contain an inline task form. Select **Create new task** or **New task** in the navigation to open `/new`, where the complete task form is displayed. Existing cards open `/task/:id` for editing and deletion.
=======
# lab-15
>>>>>>> c782ccab68c3b122970a0a0f8ac9abc0e42aef46
