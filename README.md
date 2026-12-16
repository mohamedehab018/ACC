# ACC – Café Management & Reservation Website

ACC (Alex Coffee Corner) is a web-based platform for a **single café**. Customers can browse the café menu, request a table reservation, and review or cancel their bookings. A menu management page provides controls for maintaining menu products.

The project is built as a university Web Programming Phase 2 application with a static HTML, CSS, and JavaScript frontend, an Express API, and MongoDB persistence for menu items and reservations.

## Features

- **Home page:** Café introduction, featured menu items, visit information, and a quick reservation form.
- **Menu browsing:** Browse 24 seeded products across Coffee, Pastries, and Desserts; filter by category and search by name. The menu is for viewing; orders are placed at the café counter.
- **Table reservations:** Submit a reservation request with customer name, phone, email, date, time, guest count, and an optional note. Reservation records are stored through the backend API.
- **Registration and login demo:** Browser-side registration and login flow. Account data is held in that browser's `localStorage`; this is not server-side authentication.
- **My Bookings:** View reservations associated with the signed-in email, and cancel a request.
- **Menu management:** Add, edit, search, filter, and delete menu products through the Manage Menu page and API.
- **Light and Dark themes:** Switch themes; the selected preference is saved in the browser.
- **Responsive layout:** Pages include layouts for desktop and smaller screens.

> **Prototype note:** The login/register flow and menu management page do not implement protected server-side accounts or roles. Do not use them to manage real customer accounts or sensitive business data.

## Team Members

Replace the placeholders with the team's names, university IDs, and verified contributions before submission.

| Member Name | University ID |
| --- | --- |
| Mohamed Ehab Abdelhamid | 2403246085 |
| Youssef Ahmed Farouk Taha Shawon | 2402248298 |
| Mohamed Emad Youssef | 2403241727 |
| Nour El-Din Tarek Mamdouh | 2403247191 |
| Jana Mohamed Gomaa | 2403245618 |
| Malak Hamdy Farag Mohamed | 2406254555 |
| Mahmoud Ahmed Salem | 2403243324 |
## Technology Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Node.js
- Express.js
- MongoDB
- Mongoose
- `dotenv` for environment configuration
- `cors` for Cross-Origin Resource Sharing
- `nodemon` for development server restarts

The frontend is served by Express from `frontend/`. The backend uses CommonJS modules.

## Project Structure

```text
ACC/
├── frontend/
│   ├── index.html
│   ├── pages/
│   │   ├── bookings.html
│   │   ├── login.html
│   │   ├── manage.html
│   │   ├── menu.html
│   │   ├── register.html
│   │   └── reservation.html
│   ├── css/
│   ├── docs/
│   ├── images/
│   ├── js/
│   └── snippets/
├── backend/
│   ├── models/
│   │   ├── MenuItem.js
│   │   └── Reservation.js
│   ├── data.js
│   ├── seed.js
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   └── .env.example
├── .gitignore
└── README.md
```

## Prerequisites

- [Node.js](https://nodejs.org/) and npm. The backend package declares Node.js `>=20.19.0`.
- A MongoDB Atlas cluster or another reachable MongoDB database.
- Git.

## Installation and Setup

1. Clone the repository and enter the project:

   ```bash
   git clone https://github.com/mohamedehab018/ACC.git
   cd ACC
   ```

2. Enter the backend directory and install its dependencies:

   ```bash
   cd backend
   npm install
   ```

3. Create a private environment file by copying `.env.example` to `.env` inside `backend/`.

   PowerShell:

   ```powershell
   Copy-Item .env.example .env
   ```

   macOS/Linux:

   ```bash
   cp .env.example .env
   ```

   Edit `backend/.env` and set your own values:

   ```dotenv
   PORT=3000
   MONGODB_URI=YOUR_MONGODB_CONNECTION_STRING
   ```

   Replace the placeholder with the connection URI for your database. Keep the URI private and ensure the database user and network access settings allow the application to connect.

4. (Optional) Initialize or refresh the menu collection:

   ```bash
   npm run seed
   ```

   The seed script deletes **all existing MenuItem documents** and inserts the 24 products in `backend/data.js`. It does not delete reservation documents. **Do not run this command against a database with menu data you need to keep.**

5. Start the development server:

   ```bash
   npm run dev
   ```

   The production-style start script is also available:

   ```bash
   npm start
   ```

6. Open the site at [http://localhost:3000](http://localhost:3000). Express serves `frontend/` as static files, so the homepage is available at `/` and `/index.html`.

## API Documentation

All API routes are implemented in `backend/server.js`. JSON request bodies should use `Content-Type: application/json`.

| HTTP Method | Endpoint                       | Description                                                                                                                                                                                                                          |
| ----------- | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `GET`       | `/api/menu`                    | List menu items. Optional filters: `category` (`Coffee`, `Pastries`, `Desserts`), `available` or `isAvailable` (`true`/`false`), `featured` (`true`/`false`), and name search via `search`, `name`, or `q`. Filters can be combined. |
| `GET`       | `/api/menu/:id`                | Return one menu item by MongoDB ObjectId.                                                                                                                                                                                            |
| `POST`      | `/api/menu`                    | Create a menu item. Required model fields: `name`, `category`, `price`, `description`, and `image`; `isAvailable` defaults to `true` and `isFeatured` defaults to `false`. Returns the created item.                                 |
| `PUT`       | `/api/menu/:id`                | Update menu item fields for the given ObjectId. Mongoose validators run on the update. Returns the updated item.                                                                                                                     |
| `DELETE`    | `/api/menu/:id`                | Delete the menu item with the given ObjectId. Returns a confirmation and the deleted item.                                                                                                                                           |
| `GET`       | `/api/reservations`            | List reservations, newest first. Optional `email` query parameter filters by that email address. Without it, returns all reservations.                                                                                               |
| `POST`      | `/api/reservations`            | Create a reservation. Required fields: `name`, `phone`, `email`, `date`, `time`, and `guests`; `note` is optional. New reservations have status `requested`. Returns the created record.                                             |
| `PATCH`     | `/api/reservations/:id/cancel` | Set the reservation status to `cancelled` for the given ObjectId and return the updated record.                                                                                                                                      |

### Request examples

List only available coffee items matching a name:

```http
GET /api/menu?category=Coffee&available=true&search=latte
```

Create a menu item:

```json
{
  "name": "Example Coffee",
  "category": "Coffee",
  "price": 75,
  "description": "An example menu description.",
  "image": "/images/menu/coffee/espresso.jpeg",
  "isAvailable": true,
  "isFeatured": false
}
```

Create a reservation:

```json
{
  "name": "Customer Name",
  "phone": "+201000000000",
  "email": "customer@example.com",
  "date": "2026-12-20",
  "time": "18:00",
  "guests": 3,
  "note": "Optional note"
}
```

The API returns JSON. Invalid request data and invalid ObjectIds return `400`; a valid ID with no matching record returns `404`; unexpected server errors return `500`.

## Screenshots

The repository archive does not contain a screenshot directory. Add reviewed screenshots under `docs/screenshots/` and replace the placeholders below. The separate screenshot bundle includes pages that may show personal account details; redact those details before adding screenshots to a public repository.

![Home page screenshot placeholder — add a reviewed screenshot at docs/screenshots/home.png](docs/screenshots/home.png)

![Menu page screenshot placeholder — add a reviewed screenshot at docs/screenshots/menu.png](docs/screenshots/menu.png)

![Reservation page screenshot placeholder — add a reviewed screenshot at docs/screenshots/reservation.png](docs/screenshots/reservation.png)

![Login and registration screenshot placeholder — add reviewed screenshots at docs/screenshots/login.png and docs/screenshots/register.png](docs/screenshots/login-register.png)

![My Bookings screenshot placeholder — add a redacted screenshot at docs/screenshots/bookings.png](docs/screenshots/bookings.png)

![Manage Menu screenshot placeholder — add a reviewed screenshot at docs/screenshots/manage-menu.png](docs/screenshots/manage-menu.png)

![Light and Dark theme screenshots placeholder — add reviewed screenshots at docs/screenshots/themes.png](docs/screenshots/themes.png)

## Security and Environment Variables

- Keep `backend/.env` private. Never commit database credentials or other secrets to GitHub.
- Create your own local `.env` from `backend/.env.example`; do not share connection strings in screenshots or chat logs.
- `node_modules/` and `.env` are excluded by `.gitignore` and should not be committed.
- The `.env.example` file contains placeholders only; it is safe to commit.
- The current login/register flow is client-side and stores demo account data in the browser's `localStorage`. It is not server-side authentication.
- The Manage Menu page calls the menu CRUD API but has no server-side authorization in this project. Do not expose it as a protected production admin tool.

## License

No license has been specified in this repository. All rights are reserved by default unless the project owners choose and add a license.


