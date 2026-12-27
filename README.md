# Campus Cafeteria Guide — Phase 2

## Folder structure
- `Campus_Cafeteria_Guide/` is the integrated Phase 2 working project.
- `Phase1_Original_Unchanged/` is a complete extracted copy of the supplied Phase 1 archive, kept unchanged (including its original `node_modules`, source files, images and lockfiles).

## Requirements
Install Node.js (LTS) and use MongoDB locally or MongoDB Atlas.

## Run the integrated project
1. Open a terminal inside `Campus_Cafeteria_Guide/`.
2. Run `npm install`.
3. Copy `.env.example` to `.env`.
4. Set `MONGODB_URI` to your MongoDB connection string. Set `SESSION_SECRET` to a long random value.
5. Set `ADMIN_EMAIL` to the email address that should receive administrator privileges when registering. Register that account first using `/register`. Other registrations receive the normal `user` role.
6. Run `npm start`, then open `http://localhost:3000`.

## Phase 2 features
- Bootstrap-based responsive layout and login/register pages.
- Express sessions and password hashing with bcryptjs.
- Mongoose models: User, Cafeteria and Menu.
- MongoDB Create, Read, Update and Delete routes for cafeterias and menu items.
- Admin dashboard at `/admin`, protected for the configured admin account.
- Original Phase 1 pages and assets retained in the working project; exact untouched source preserved separately.

## Important
The MongoDB connection cannot be verified until you provide a valid local/Atlas database and `.env` configuration. GitHub repository integration is not performed automatically in this ZIP; add/commit/push this project to the group's existing Phase 1 repository as required by the instructor. Do not upload `.env` or passwords to GitHub.
