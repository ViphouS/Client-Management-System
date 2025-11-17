# Client Management System - Frontend

React.js frontend with DaisyUI for the Client Management System.

## Features

- Modern UI with DaisyUI components
- Sponsor CRUD operations
- Search and filter functionality
- Responsive design
- Excel export capability
- Real-time data updates

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## Installation

1. Navigate to the frontend directory:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

## Running the Application

Development mode:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

The application will start on `http://localhost:5173`

## Project Structure

```
frontend/
├── src/
│   ├── components/       # React components
│   │   ├── Header.jsx
│   │   ├── SearchBar.jsx
│   │   ├── SponsorTable.jsx
│   │   ├── SponsorForm.jsx
│   │   ├── DeleteConfirmModal.jsx
│   │   └── Toast.jsx
│   ├── services/         # API services
│   │   └── api.js
│   ├── App.jsx          # Main app component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## Technologies Used

- React 18 - UI library
- Vite - Build tool
- DaisyUI - Component library
- Tailwind CSS - Utility-first CSS
- Axios - HTTP client
- React Icons - Icon library

## Configuration

The API base URL is configured in `src/services/api.js`. Update it if your backend runs on a different port:

```javascript
const API_BASE_URL = "http://localhost:3000/api";
```

## DaisyUI Themes

The app uses DaisyUI themes. You can change the theme in `index.html`:

```html
<html lang="en" data-theme="light"></html>
```

Available themes: light, dark, cupcake, and more.
