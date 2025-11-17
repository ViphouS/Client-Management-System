# PostgreSQL Database Setup Guide

## Quick Setup

### Step 1: Open PostgreSQL Command Line

```powershell
# Navigate to PostgreSQL bin directory (adjust path if different)
cd "C:\Program Files\PostgreSQL\<version>\bin"
.\psql.exe -U postgres
```

Enter your PostgreSQL password when prompted.

### Step 2: Create Database

In the psql prompt:

```sql
CREATE DATABASE sponsor_management;
\q
```

### Step 3: Run Schema File

```powershell
cd "C:\Program Files\PostgreSQL\<version>\bin"
.\psql.exe -U postgres -d sponsor_management -f "<path-to-project>\backend\database\schema.sql"
```

### Step 4: (Optional) Load Sample Data

```powershell
.\psql.exe -U postgres -d sponsor_management -f "<path-to-project>\backend\database\sample-data.sql"
```

### Step 5: Configure Environment Variables

Create a `.env` file in the `backend` directory based on `.env.example`:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=sponsor_management
DB_USER=postgres
DB_PASSWORD=your_postgresql_password
PORT=3000
```

### Step 5: Configure Environment Variables

Create a `.env` file in the `backend` directory based on `.env.example`:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=sponsor_management
DB_USER=postgres
DB_PASSWORD=your_postgresql_password
PORT=3000
```

---

## Verify Installation

1. **Check database exists:**

```powershell
& "C:\Program Files\PostgreSQL\<version>\bin\psql.exe" -U postgres -l
```

2. **Check tables exist:**

```powershell
& "C:\Program Files\PostgreSQL\<version>\bin\psql.exe" -U postgres -d sponsor_management -c "\dt"
```

3. **Test backend connection:**

```powershell
cd backend
npm install
npm run dev
```

If successful, you should see: "Database connected successfully"

---

## Common Issues

### psql command not found

Add PostgreSQL to your PATH or use the full path to the bin directory.

### Authentication failed

Verify you're using the correct password for your PostgreSQL installation.

### Database already exists

Either drop and recreate the database, or run the schema file on the existing database.

---

## Next Steps

After database setup:

1. Install backend dependencies: `npm install`
2. Start the backend server: `npm run dev`
3. In a new terminal, start the frontend: `cd frontend && npm run dev`
4. Open your browser to `http://localhost:5173`
