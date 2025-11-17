# Client Management System - Backend

Express.js backend API for the Client Management System.

## Features

- RESTful API for sponsor management
- PostgreSQL database integration
- Search and sort functionality
- Excel export capability
- CORS enabled for frontend integration

## Prerequisites

- Node.js (v14 or higher)
- PostgreSQL (v14 or higher)
- npm or yarn

## Installation

1. Navigate to the backend directory:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Set up environment variables:

- Copy `.env` file and update with your database credentials:

```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=sponsor_management
DB_USER=your_username
DB_PASSWORD=your_password
PORT=3000
```

4. Create the database:

```bash
# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE sponsor_management;
```

5. Run the database schema:

```bash
psql -U postgres -d sponsor_management -f database/schema.sql
```

## Running the Server

Development mode with auto-reload:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

The server will start on `http://localhost:3000`

## API Endpoints

### Get All Sponsors

```
GET /api/sponsors?search=term&sortBy=field&order=asc
```

### Get Single Sponsor

```
GET /api/sponsors/:id
```

### Create Sponsor

```
POST /api/sponsors
Body: JSON with sponsor data
```

### Update Sponsor

```
PUT /api/sponsors/:id
Body: JSON with sponsor data
```

### Delete Sponsor

```
DELETE /api/sponsors/:id
```

### Export to Excel

```
GET /api/sponsors/export
```

## Database Schema

See `database/schema.sql` for the complete database schema.

## Technologies Used

- Express.js - Web framework
- pg (node-postgres) - PostgreSQL client
- cors - Cross-origin resource sharing
- dotenv - Environment variables
- exceljs - Excel export functionality
