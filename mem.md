
# Project: Seminar Guestbook

## Overview
A Single Page Application (SPA) for a seminar guestbook, built with Vanilla JavaScript, HTML5, and CSS3.

## Architecture
- **GuestbookApp**: Main entry point, handles initialization and event orchestration.
- **Storage**: Static class managing `localStorage` persistence ('guestbook_entries').
- **UI**: Static class managing DOM manipulations, rendering, and animations.
- **ChatBot**: Handles the logic for the floating chat assistant.

## Key Conventions
- **Styling**: Makerspace aesthetic (Dark mode, Industrial Orange/Yellow accents, Monospace fonts).
- **Animations**: CSS Keyframes for entry (slideIn), page load (slideUpFade), and validation (shake).
- **Security**: Basic HTML escaping for user inputs to prevent XSS.
- **Persistence**: Data is stored as a JSON array in localStorage.
