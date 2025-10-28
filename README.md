# Tickify - Ticket Management System

A modern, responsive ticket management web application built with PHP and Twig templating engine.

## Tech Stack

- **PHP** - Server-side language
- **Twig** - Templating engine
- **Vanilla JavaScript** - Client-side interactivity
- **Tailwind CSS** - Styling (via CDN)
- **Toastify.js** - Toast notifications
- **localStorage** - Data persistence

## Setup & Installation

```bash
composer install

php -S localhost:8000 -t public
```

Open browser at `http://localhost:8000`

## Test Credentials

**Demo Account:**
- Email: `demo@test.com`
- Password: `password123`

Or create a new account - authentication is simulated using localStorage.

## Features

- **Landing Page** - Hero section with wavy SVG background and decorative elements
- **Authentication** - Login/Signup with form validation
- **Dashboard** - Overview statistics (Total, Open, In Progress, Closed tickets)
- **Ticket Management** - Full CRUD operations with real-time validation
- **Responsive Design** - Mobile, tablet, and desktop optimized (max-width: 1440px)
- **Protected Routes** - Session-based authorization

## Project Structure

```
ticket-management-twig/
├── public/
│   ├── index.php          # Main entry point and router
│   ├── .htaccess          # URL rewriting rules
│   └── js/
│       ├── auth.js        # Authentication logic
│       ├── tickets.js     # Ticket CRUD operations
│       ├── utils.js       # Utility functions
│       └── ticket-detail.js # Ticket detail page logic
├── templates/
│   ├── layout/
│   │   ├── base.html.twig   # Base layout
│   │   ├── header.html.twig # Header component
│   │   └── footer.html.twig # Footer component
│   └── pages/
│       ├── landing.html.twig      # Landing page
│       ├── auth.html.twig         # Login/Signup page
│       ├── dashboard.html.twig    # Dashboard
│       ├── tickets.html.twig      # All tickets list
│       ├── new-ticket.html.twig   # Create new ticket
│       └── ticket-detail.html.twig # Ticket detail/edit
├── vendor/                # Composer dependencies
└── composer.json          # PHP dependencies
```

## Status Values

- `open` - Green badge
- `in_progress` - Yellow badge
- `closed` - Gray badge

## Accessibility

- Semantic HTML elements
- Keyboard navigation support
- Sufficient color contrast
- Focus states on interactive elements

## State & Session Management

**State Management:**
- Client-side JavaScript handles all state management
- No server-side sessions - purely localStorage-based

**Session Storage:**
- Users: `Tickify_users` (localStorage)
- Current User: `Tickify_current_user` (localStorage)
- Tickets: `tickets` (localStorage)

Logout clears the session and redirects to the landing page.

## Routes

- `/` - Landing page
- `/auth` - Login/Signup page
- `/dashboard` - User dashboard
- `/tickets` - All tickets list
- `/tickets/new` - Create new ticket
- `/ticket/{id}` - View/Edit ticket details

## Development Notes

### Twig vs React

This project uses **Twig for templating** (server-side) and **vanilla JavaScript** for interactivity, as opposed to React's component-based architecture. Key differences:

- **Templates** instead of JSX components
- **Template inheritance** (`extends`, `blocks`) instead of component composition
- **Vanilla JS** instead of hooks and state management
- **localStorage** for data persistence (same as React version)

### Architecture

The application follows a hybrid approach:
1. **Twig** renders the initial HTML on the server
2. **JavaScript** handles all dynamic behavior (auth, CRUD operations)
3. **localStorage** persists all data client-side
4. **TailwindCSS** provides identical styling to the React version
