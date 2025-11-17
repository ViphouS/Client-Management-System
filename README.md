# Client Management System

A full-stack web application for managing sponsor contacts and business relationships.

## Overview

This system helps business development teams efficiently manage and track sponsor contacts, preventing duplicate outreach efforts and providing centralized access to contact information. Built as a portfolio project demonstrating full-stack development capabilities.

## Technology Stack

- **Frontend**: React.js with DaisyUI and Tailwind CSS
- **Backend**: Express.js (Node.js)
- **Database**: PostgreSQL
- **Build Tool**: Vite

## Features

✅ Complete CRUD operations for sponsor management
✅ Search by company name
✅ Sort by multiple fields (name, status, type, date)
✅ Export data to Excel
✅ Contact information management (phone, email, Telegram, LinkedIn)
✅ Status tracking (Contacted, Presented, Confirmed, Rejected, Signed)
✅ Responsibility assignment
✅ Modern, responsive UI with DaisyUI components

## Project Structure

```
Client Management Project/
├── backend/              # Express.js API server
│   ├── config/          # Database configuration
│   ├── controllers/     # Request handlers
│   ├── routes/          # API routes
│   ├── database/        # Database schema
│   ├── server.js        # Main server file
│   └── package.json
├── frontend/            # React.js application
│   ├── src/
│   │   ├── components/  # UI components
│   │   ├── services/    # API services
│   │   ├── App.jsx      # Main app
│   │   └── main.jsx     # Entry point
│   └── package.json
└── PRD.md              # Product Requirements Document
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- PostgreSQL (v14 or higher)
- npm or yarn

### Installation

1. **Set up the database**:

```powershell
# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE sponsor_management;

# Exit psql
\q

# Run schema
psql -U postgres -d sponsor_management -f backend/database/schema.sql
```

2. **Install backend dependencies**:

```powershell
cd backend
npm install
```

3. **Configure backend environment**:

Create a `.env` file in the backend directory based on `.env.example`:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=sponsor_management
DB_USER=postgres
DB_PASSWORD=your_password
PORT=3000
```

4. **Install frontend dependencies**:

```powershell
cd ../frontend
npm install
```

### Running the Application

1. **Start the backend server** (from backend directory):

```powershell
npm run dev
```

Backend will run on `http://localhost:3000`

2. **Start the frontend** (from frontend directory, in a new terminal):

```powershell
npm run dev
```

Frontend will run on `http://localhost:5173`

3. **Open your browser** and navigate to `http://localhost:5173`

## Usage

### Adding a Sponsor

1. Click "Add New Sponsor" button
2. Fill in the required fields (marked with \*)
3. Click "Add Sponsor" to save

### Editing a Sponsor

1. Click the edit icon (✏️) on any sponsor row
2. Update the information
3. Click "Update Sponsor" to save changes

### Deleting a Sponsor

1. Click the delete icon (🗑️) on any sponsor row
2. Confirm the deletion in the modal

### Searching & Filtering

- Use the search bar to find sponsors by company name
- Use the sort dropdown to organize by different fields
- Change sort order between ascending and descending

### Exporting Data

- Click "Export to Excel" button to download all sponsor data
- File will be named `sponsors_export_YYYYMMDD.xlsx`

## API Documentation

See `backend/README.md` for detailed API documentation.

## Database Schema

See `backend/database/schema.sql` for the complete database schema.

## Sponsor Types

- Venue
- Media
- School
- Cash
- NGO
- Corporate
- Transportation
- Booth

## Status Types

- Contacted (Blue)
- Presented (Yellow)
- Confirmed (Green)
- Rejected (Red)
- Signed (Purple)

## Troubleshooting

### Backend won't start

- Ensure PostgreSQL is running
- Check database credentials in `.env`
- Verify the database exists and schema is loaded

### Frontend can't connect to backend

- Ensure backend is running on port 3000
- Check API URL in `frontend/src/services/api.js`
- Verify CORS is enabled in backend

### Database connection errors

- Confirm PostgreSQL service is running
- Verify database credentials
- Check if database `sponsor_management` exists

## Future Enhancements

- User authentication and authorization
- Activity logging and audit trail
- Email integration
- Advanced filtering options
- Dashboard with analytics
- Mobile app version

## License

This project is developed as a portfolio demonstration and is available for educational purposes.

## Author

Developed by ViphouS as a full-stack development portfolio project.

## Contact

For questions or collaboration opportunities, please reach out through [GitHub/LinkedIn/Email].
