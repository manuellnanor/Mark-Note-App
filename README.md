# Mark Note App

A **prototype Markdown note tracking app** built with React. This app allows users to create, edit, and manage notes with live Markdown preview, auto-save, and search functionality.  

---

## Features

- **Create, Edit, and Delete Notes** – Manage your notes easily.  
- **Live Markdown Preview** – Split view editor: write on the left, preview on the right.  
- **Auto-save** – Notes are automatically saved to local storage with debouncing to reduce unnecessary writes.  
- **Sidebar** – Displays all notes with title and creation date.  
- **Search Functionality** – Filter notes by title or content.  
- **Dark/Light Mode Toggle** – Switch between dark and light themes for comfortable usage.  

---

## Technical Requirements

- Built with **React** using functional components and hooks.  
- Uses **react-markdown** for rendering Markdown previews.  
- Fully **responsive design** for desktop and mobile.  
- Clean, modern UI built with **Tailwind CSS v4**.  

---

## Project Structure & Constraints

- UI is **modularized into separate components** where appropriate (e.g., Sidebar, NoteEditor, NotePreview, Header).  
- State is managed with React hooks.  
- Local storage used for persistence.  

---

## Installation

1. Clone the repository:

```bash
git clone https://github.com/manuellnanor/Mark-Note-App.git
cd Mark-Note-App
