# stage-2-vue

## Project setup
# DomTicket - Vue Ticket Management App

This repository contains a Vue 3 application implementing a ticket management system (DomTicket) with authentication simulation, dashboard, and CRUD operations for tickets.

## Features

- Landing page with hero section, wavy background, and decorative elements
- Authentication (Login & Signup) simulated with localStorage token (`ticketapp_session`)
- Protected routes for Dashboard and Ticket Management
- Dashboard with ticket statistics (total, open, in progress, resolved)
- Ticket Management: Create, Read, Update, Delete tickets with validation and user feedback
- Toast notifications for success/error messages
- Responsive layout with a max-width of 1440px and centered content

## Frameworks & Libraries

- Vue 3
- Vue Router 4
- Vuex 4
- Vue Toastification
- Vee-Validate (optional - not heavily used)
- Axios (optional - included for future API calls)
- @mdi/font for icons

## Installation

1. Install dependencies:

```powershell
npm install
```

2. Run the development server:

```powershell
npm run serve
```

3. Open the app in your browser at `http://localhost:8080` (or the port shown in the terminal).

## Project Structure

- `src/main.js` - App bootstrap, router and store registration
- `src/router/index.js` - Route definitions and auth guard
- `src/store/index.js` - Vuex store managing user and tickets
- `src/views` - Pages: `LandingPage.vue`, `LoginPage.vue`, `SignupPage.vue`, `DashboardPage.vue`, `TicketManagementPage.vue`
- `src/components/tickets` - `TicketList.vue`, `TicketForm.vue`
- `src/styles/main.css` - Global styles and variables

## Authentication

- Authentication is simulated. On login or signup, a random token is stored in `localStorage` under the key `ticketapp_session`.
- Protected routes (`/dashboard`, `/tickets`) check for this token and redirect to `/auth/login` if missing.
- Logout clears the session and Vuex store.

## Validation Rules & Error Handling

- `title` and `status` are required for tickets.
- `status` must be one of `open`, `in_progress`, or `closed`.
- Inline error messages are displayed beneath form controls.
- Toast notifications display success or error outcomes for user actions.
- Unauthorized access redirects to `/auth/login` with a protected route guard.

## Accessibility Notes

- Semantic HTML elements are used where applicable.
- Form labels are associated with inputs.
- Focus styles rely on browser defaults; consider enhancing for production.

## Test User

You can create any account via the Signup page. Example:

- Email: `test@example.com`
- Password: `password123`

## Known Issues & Next Steps

- This app simulates backend interactions; integrate with a real API for persistence.
- Add automated tests for critical flows (auth, ticket CRUD).
- Improve accessibility (aria attributes, keyboard shortcuts, focus management).
- Add pagination and search for tickets.

## License

This project is provided as-is for learning and assessment purposes.
