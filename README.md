# CICS Consultation Appointment System

A Laravel application for the College of Information and Computing Sciences. The repository currently contains a Laravel starter application and a separate frontend prototype for managing consultation appointments.

## Current status

The appointment interface is in `.github/Frontend/index.html`, with its styles and JavaScript in `.github/Frontend/resources/`. It presents a form and appointment list with search, status filtering, editing, and deletion.

The prototype expects JSON endpoints for listing, creating, updating, deleting, and changing appointment statuses. Those appointment routes, controllers, models, and database migrations are not currently implemented in the Laravel application, and the prototype is not wired into the app's normal routes or Vite build. The active application is based on Laravel's React and Inertia starter kit, including authentication, profile and security settings, and team features.

## Requirements

- PHP 8.3 or later
- Composer 2
- Node.js 22 and npm
- SQLite (the default database connection)

## Setup

From the project directory, install dependencies and prepare the application:

```sh
composer setup
```

The setup script installs PHP and JavaScript dependencies, creates `.env` if needed, generates the application key, runs database migrations, and builds frontend assets.

Start the Laravel server:

```sh
php artisan serve
```

For frontend development with hot reload, run this in a second terminal:

```sh
npm run dev
```

Open the URL printed by `php artisan serve` in your browser.

## Tests and checks

Run the application test suite and PHP lint/type checks:

```sh
composer test
```

Run the CI checks, including frontend lint and TypeScript checks:

```sh
composer ci:check
```

## Project layout

- `app/` — Laravel application code
- `routes/` — web and settings routes
- `database/migrations/` — database schema
- `resources/js/` and `resources/css/` — active Inertia/React frontend
- `.github/Frontend/` — consultation appointment interface prototype
- `tests/` — PHPUnit feature and unit tests
