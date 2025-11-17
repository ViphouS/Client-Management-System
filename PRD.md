# Product Requirements Document (PRD)

## Client Management System for BD Team

---

## 1. Project Overview

### 1.1 Project Name

Client Management System (CMS) - Sponsor Contact Management Platform

### 1.2 Project Purpose

A full-stack web application designed to help business development teams efficiently manage and track sponsor contacts. The system prevents duplicate outreach efforts and provides centralized access to contact information. This project serves as a comprehensive demonstration of full-stack development capabilities.

### 1.3 Technology Stack

- **Frontend**: React.js with DaisyUI components
- **Backend**: Express.js (Node.js)
- **Database**: PostgreSQL
- **Architecture**: RESTful API

### 1.4 Target Users

Business development teams managing large contact databases (200+ contacts)

### 1.5 Deployment

Development environment (localhost)

---

## 2. Problem Statement

Business development teams face challenges in:

- Tracking multiple sponsor contacts efficiently
- Preventing duplicate contact attempts to the same sponsor
- Quickly finding contact information for specific companies
- Managing sponsor relationship status across the team
- Coordinating responsibility for each sponsor relationship

---

## 3. Goals and Objectives

### Primary Goals

1. Centralize all sponsor contact information in one accessible system
2. Enable team members to track sponsor relationship status
3. Prevent multiple team members from contacting the same sponsor
4. Provide quick search and filtering capabilities
5. Allow data export for offline use or reporting

### Success Metrics

- All 200+ sponsor contacts stored and accessible
- Easy CRUD operations for contact management
- Efficient search and filter functionality
- Data export capability for team coordination

---

## 4. Functional Requirements

### 4.1 Core Features

#### 4.1.1 Sponsor Management (CRUD Operations)

**Create Sponsor**

- Add new sponsor contact with all required fields
- Auto-increment sponsor number (n.)
- Validate required fields before submission

**Read/View Sponsors**

- Display all sponsors in a table/list view
- Show all sponsor details including contact information
- View individual sponsor details

**Update Sponsor**

- Edit existing sponsor information
- Update sponsor status and responsible person
- Modify contact details and remarks

**Delete Sponsor**

- Remove sponsor records from the system
- Confirmation prompt before deletion

#### 4.1.2 Data Fields

| Field Name               | Data Type | Required | Description                      |
| ------------------------ | --------- | -------- | -------------------------------- |
| n.                       | Integer   | Auto     | Sequential number (Primary Key)  |
| Company/Institution Name | String    | Yes      | Name of the sponsor organization |
| Sponsor Type             | Enum      | Yes      | Type of sponsorship offered      |
| Key Contact Person       | String    | Yes      | Name of primary contact          |
| Position                 | String    | No       | Job title of contact person      |
| Phone                    | String    | No       | Phone number                     |
| Email                    | String    | No       | Email address                    |
| Telegram                 | String    | No       | Telegram username/handle         |
| LinkedIn                 | URL       | No       | LinkedIn profile link            |
| Status                   | Enum      | Yes      | Current relationship status      |
| Responsible By           | String    | Yes      | BD member handling this contact  |
| Remark                   | Text      | No       | Additional notes or comments     |
| Created At               | Timestamp | Auto     | Record creation date             |
| Updated At               | Timestamp | Auto     | Last modification date           |

**Sponsor Type Options:**

- Venue
- Media
- School
- Cash
- NGO
- Corporate
- Transportation
- Booth

**Status Options:**

- Contacted
- Presented
- Confirmed
- Rejected
- Signed

#### 4.1.3 Search and Filter

**Search Functionality**

- Search sponsors by company/institution name
- Real-time search results
- Case-insensitive search

**Sort Functionality**

- Sort by: Company Name (A-Z, Z-A)
- Sort by: Status
- Sort by: Sponsor Type
- Sort by: Date Added (newest/oldest)
- Default sorting: Most recently added

#### 4.1.4 Data Export

**Excel Export**

- Download all sponsor data as Excel file (.xlsx)
- Include all fields in export
- Maintain data formatting
- File naming convention: `sponsors_export_YYYYMMDD.xlsx`

---

## 5. Technical Requirements

### 5.1 Database Schema

```sql
CREATE TABLE sponsors (
    id SERIAL PRIMARY KEY,
    company_name VARCHAR(255) NOT NULL,
    sponsor_type VARCHAR(50) NOT NULL,
    contact_person VARCHAR(255) NOT NULL,
    position VARCHAR(255),
    phone VARCHAR(50),
    email VARCHAR(255),
    telegram VARCHAR(100),
    linkedin VARCHAR(500),
    status VARCHAR(50) NOT NULL,
    responsible_by VARCHAR(255) NOT NULL,
    remark TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Index for faster searches
CREATE INDEX idx_company_name ON sponsors(company_name);
CREATE INDEX idx_status ON sponsors(status);
CREATE INDEX idx_sponsor_type ON sponsors(sponsor_type);
```

### 5.2 API Endpoints

#### Base URL: `http://localhost:3000/api`

| Method | Endpoint           | Description        | Request Body                              | Response                 |
| ------ | ------------------ | ------------------ | ----------------------------------------- | ------------------------ |
| GET    | `/sponsors`        | Get all sponsors   | Query params: `search`, `sortBy`, `order` | Array of sponsor objects |
| GET    | `/sponsors/:id`    | Get single sponsor | -                                         | Sponsor object           |
| POST   | `/sponsors`        | Create new sponsor | Sponsor data (JSON)                       | Created sponsor object   |
| PUT    | `/sponsors/:id`    | Update sponsor     | Sponsor data (JSON)                       | Updated sponsor object   |
| DELETE | `/sponsors/:id`    | Delete sponsor     | -                                         | Success message          |
| GET    | `/sponsors/export` | Export to Excel    | -                                         | Excel file download      |

#### Example API Request/Response

**GET /sponsors?search=ABC&sortBy=company_name&order=asc**

```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "id": 1,
      "company_name": "ABC Corporation",
      "sponsor_type": "Corporate",
      "contact_person": "John Doe",
      "position": "Marketing Manager",
      "phone": "+855-12-345-678",
      "email": "john.doe@abc.com",
      "telegram": "@johndoe",
      "linkedin": "https://linkedin.com/in/johndoe",
      "status": "Contacted",
      "responsible_by": "Alice Chen",
      "remark": "Interested in venue sponsorship",
      "created_at": "2025-01-15T10:30:00Z",
      "updated_at": "2025-01-15T10:30:00Z"
    }
  ]
}
```

**POST /sponsors**

```json
{
  "company_name": "XYZ Media Group",
  "sponsor_type": "Media",
  "contact_person": "Jane Smith",
  "position": "Director",
  "phone": "+855-98-765-432",
  "email": "jane@xyzmedia.com",
  "telegram": "@janesmith",
  "linkedin": "https://linkedin.com/in/janesmith",
  "status": "Contacted",
  "responsible_by": "Bob Lee",
  "remark": "Follow up next week"
}
```

### 5.3 Frontend Components

**Main Components:**

1. **SponsorList** - Display all sponsors in table format
2. **SponsorForm** - Create/Edit sponsor form
3. **SponsorDetail** - View individual sponsor details
4. **SearchBar** - Search and filter controls
5. **ExportButton** - Excel export functionality

**UI Framework:**

- DaisyUI components for consistent styling
- Responsive table for sponsor listing
- Modal for create/edit forms
- Toast notifications for success/error messages

---

## 6. User Interface Requirements

### 6.1 Layout Structure

**Main Dashboard**

- Header with system title
- Search bar and filters section
- Action buttons (Add New Sponsor, Export to Excel)
- Sponsor list table
- Pagination controls (if needed)

**Sponsor Table Columns:**

1. No. (n.)
2. Company Name
3. Sponsor Type
4. Contact Person
5. Contact Methods (Phone/Email/Telegram/LinkedIn)
6. Status (with color coding)
7. Responsible By
8. Actions (Edit, Delete buttons)

**Status Color Coding:**

- Contacted: Blue
- Presented: Yellow
- Confirmed: Green
- Rejected: Red
- Signed: Purple

### 6.2 Form Design

**Add/Edit Sponsor Form:**

- Two-column layout for efficient space usage
- Required field indicators (\*)
- Dropdown selects for Sponsor Type and Status
- Text inputs for contact information
- Textarea for remarks
- Save and Cancel buttons

---

## 7. Non-Functional Requirements

### 7.1 Performance

- Page load time: < 2 seconds
- API response time: < 500ms
- Support for 200+ records without performance degradation

### 7.2 Usability

- Intuitive interface requiring minimal training
- Clear visual feedback for all actions
- Consistent UI patterns using DaisyUI

### 7.3 Data Integrity

- Form validation on both frontend and backend
- Required field enforcement
- Data type validation
- Duplicate detection warnings

### 7.4 Scalability

- Database design supports growth beyond 200 contacts
- Efficient indexing for search operations

---

## 8. Project Scope

### 8.1 In Scope

✅ CRUD operations for sponsor management
✅ Search by company name
✅ Sort by multiple fields
✅ Data export to Excel
✅ Contact information management
✅ Status tracking
✅ Responsibility assignment

### 8.2 Out of Scope

❌ User authentication and authorization
❌ Multi-user role management
❌ Activity logging/audit trail
❌ Email notifications
❌ Calendar integration
❌ Document attachment storage
❌ Mobile application
❌ Cloud deployment
❌ Automated testing
❌ Last contact date tracking
❌ Priority/urgency flags

---

## 9. Development Phases

### Phase 1: Backend Development

1. Set up Express.js server
2. Configure PostgreSQL database connection
3. Create database schema and tables
4. Implement RESTful API endpoints
5. Add search and sort functionality
6. Implement Excel export feature

### Phase 2: Frontend Development

1. Set up React.js project with DaisyUI
2. Create main layout and navigation
3. Build sponsor list component with table
4. Develop add/edit sponsor form
5. Implement search and sort UI
6. Add export button functionality
7. Integrate with backend APIs

### Phase 3: Integration & Testing

1. Connect frontend with backend APIs
2. Test all CRUD operations
3. Verify search and sort functionality
4. Test Excel export
5. Fix bugs and refine UI/UX

---

## 10. Dependencies and Assumptions

### Dependencies

- Node.js and npm installed
- PostgreSQL database server running
- Modern web browser (Chrome, Firefox, Safari)

### Assumptions

- Development environment setup for demonstration purposes
- Users have modern web browsers
- PostgreSQL database server is available
- Team members have appropriate access credentials

---

## 11. Success Criteria

The project will be considered successful when:

1. ✅ All CRUD operations function correctly
2. ✅ Search returns accurate results
3. ✅ Sorting works for all specified fields
4. ✅ Excel export generates valid file with all data
5. ✅ UI is intuitive and responsive
6. ✅ Database properly stores and retrieves 200+ contacts
7. ✅ System demonstrates full-stack development skills
8. ✅ Code is clean, organized, and documented

---

## 12. Future Enhancements (Post-MVP)

Potential features for future versions:

- User authentication and role-based access
- Email integration for direct contact
- Activity timeline for each sponsor
- Document attachment capability
- Advanced filtering options
- Dashboard with analytics and insights
- Mobile-responsive design improvements
- Cloud deployment
- Automated backup system

---

## 13. Documentation Requirements

### Code Documentation

- Inline comments for complex logic
- README.md with setup instructions
- API documentation

### User Documentation

- Basic user guide for BD team members
- Screenshots of main features

---

## Appendix

### Tech Stack Details

**Backend (Express.js)**

- express: ^4.18.0
- pg (node-postgres): ^8.11.0
- cors: ^2.8.5
- dotenv: ^16.0.0
- exceljs: ^4.3.0 (for Excel export)

**Frontend (React.js)**

- react: ^18.2.0
- react-dom: ^18.2.0
- axios: ^1.4.0
- daisyui: ^3.0.0
- tailwindcss: ^3.3.0

**Database**

- PostgreSQL 14+

### Environment Variables

```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=sponsor_management
DB_USER=your_db_user
DB_PASSWORD=your_db_password
PORT=3000
```

---

**Document Version:** 1.0  
**Last Updated:** November 17, 2025  
**Project Status:** Portfolio Project
