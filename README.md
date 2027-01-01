# Clone-Netflix

A Netflix-inspired streaming application built using **React.js and Vite** for learning and practical development purposes.

**Reference:** [Netflix UAE](https://www.netflix.com/ae-en/)

> This is an educational project and is not affiliated with Netflix. Netflix is a fictional streaming platform, and all displayed movie and series information is sample content unless otherwise specified.

## Project Overview

The objective of this project is to develop a responsive streaming platform inspired by Netflix while learning and implementing modern React development concepts.

The application includes a Netflix-inspired user interface, movie and TV series listings, multiple pages, and Firebase authentication.

## Features

- Responsive navigation bar, hero section, content sliders, and footer.
- Movie and TV series listings.
- Category-wise content display:
  - Trending
  - Action
  - Comedy
  - Drama
  - Thriller
- Multiple pages using React Router:
  - Home
  - TV Shows
  - Movies
  - New & Popular
  - My List
- Custom Page Not Found screen.
- Firebase Authentication:
  - User signup
  - User login
  - User logout
- Protected routes (planned).
- Movie and series detail pages (planned).
- Trailer and preview functionality (planned).

## Tech Stack

| Technology              | Purpose                           |
| ----------------------- | --------------------------------- |
| React.js                | Frontend development              |
| Vite                    | Development server and build tool |
| JavaScript (ES6+)       | Application logic                 |
| HTML5                   | Application structure             |
| CSS3                    | Styling and responsive design     |
| React Hooks             | State and lifecycle management    |
| React Router            | Client-side routing               |
| Firebase Authentication | User authentication               |
| Git & GitHub            | Version control                   |

## Development Roadmap

### Phase 1 – Project Setup and UI Development

- [x] Set up React project using Vite.
- [x] Install project dependencies.
- [x] Configure the initial project structure.
- [x] Develop the Netflix-inspired UI.
- [x] Create reusable React components.
- [x] Implement responsive styling.
- [x] Display sample movie and series data.

**Status:** Completed.

### Phase 2 – Routing, Authentication and Content Management

- [x] Configure React Router.
- [x] Create multiple application pages.
- [x] Integrate Firebase Authentication.
- [x] Implement user signup and login.
- [x] Implement logout functionality.
- [x] Implement protected routes.
- [x] Integrate TMDB API for movie and series data.
- [x] Complete dynamic category-wise content management.

**Status:** Completed.

### Phase 3 – Advanced Features and Final Integration

- [x] Create movie and series detail pages.
- [x] Implement trailer and preview functionality.
- [x] Improve movie and series browsing with search, My List and sliders.
- [x] Handle loading states and errors.
- [ ] Perform application testing and debugging.
- [ ] Finalize responsive design and UI improvements.

**Status:** In Progress.

## Installation and Setup

### Prerequisites

- Node.js 22.22 or newer.
- npm.
- Git.
- Visual Studio Code (recommended).

### 1. Clone the repository

```bash
git clone https://github.com/Aparna202596/Clone-Netflix.git
```

### 2. Navigate to the project directory

```bash
cd Clone-Netflix
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure Firebase

1. Create a project in the [Firebase Console](https://console.firebase.google.com/).
2. Register a Firebase Web App.
3. Enable Email/Password authentication.
4. Copy `.env.example` to `.env.local`.
5. Add your Firebase configuration values to `.env.local`.

### 5. Start the development server

```bash
npm run dev
```

Open the local development URL displayed in your terminal, usually:

```text
http://localhost:5173/
```

## Environment Variables

The application uses Vite environment variables to configure Firebase.

Create a `.env.local` file in the project root and provide the following values:

```env
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
VITE_FIREBASE_PROJECT_ID=your_firebase_project_id
VITE_FIREBASE_APP_ID=your_firebase_app_id
```

**Note:** Never commit `.env.local` to GitHub. Keep your local environment configuration separate from the repository.

## Available Scripts

| Command           | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the development server         |
| `npm run build`   | Create a production build            |
| `npm run lint`    | Run ESLint to check code quality     |
| `npm run preview` | Preview the production build locally |

## Project Folder Structure

```text
Clone-Netflix/
│
├── public/
│   └── favicon.svg
│
├── src/
│   ├── components/    # Reusable UI components
│   ├── context/       # Authentication state management
│   ├── data/          # Sample movie and series data
│   ├── firebase/      # Firebase configuration
│   ├── hooks/         # Custom React Hooks
│   ├── layouts/       # Shared page layouts
│   ├── pages/         # Application pages
│   ├── App.jsx        # Main application component
│   ├── index.css      # Global styles
│   └── main.jsx       # Application entry point
│
├── .env.example       # Firebase environment template
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

## Project Progress

| Phase   | Description                                    | Status      |
| ------- | ---------------------------------------------- | ----------- |
| Phase 1 | Project Setup and UI Development               | Completed   |
| Phase 2 | Routing, Authentication and Content Management | In Progress |
| Phase 3 | Advanced Features and Final Integration        | Pending     |

## Credits

This product uses the TMDB API but is not endorsed or certified by TMDB.

## Author

Developed as a practical React learning project.

**GitHub Repository:** [Aparna202596/Clone-Netflix](https://github.com/Aparna202596/Clone-Netflix)
