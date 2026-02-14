
# Project: Seminar Guestbook

## Overview
A Single Page Application (SPA) for a seminar guestbook, built with Vanilla JavaScript, HTML5, and CSS3.

## Architecture
- **File Structure**:
  - `index.html`: Main entry point, links CSS and JS.
  - `css/style.css`: Contains all Makerspace styling.
  - `js/app.js`: Main application logic (`GuestbookApp`).
  - `js/storage.js`: Handles data persistence (`Storage`).
  - `js/ui.js`: Manages DOM and rendering (`UI`).
  - `js/chatbot.js`: Controls the assistant (`ChatBot`).

- **Modules**:
  - **GuestbookApp**: Orchestrates the application flow.
  - **Storage**: Static class for `localStorage` ('guestbook_entries').
  - **UI**: Static class for DOM updates and animations.
  - **ChatBot**: Independent class for chat interactions.

## Key Conventions
- **Styling**: Makerspace aesthetic (Dark mode #1a1a1a, Industrial Orange #ff8c00, Yellow #ffd700, Monospace fonts).
- **Animations**: CSS Keyframes for entry (slideIn), page load (slideUpFade), and validation (shake).
- **Security**: HTML escaping via `UI.escapeHTML` to prevent XSS.
- **Persistence**: Data is stored as a JSON array in localStorage.
