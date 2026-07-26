# feedhive
FeedHive is a web-based anonymous review management system developed for educational institutions. It provides students with a secure platform to submit honest feedback while allowing teachers, principals, and administrators to access meaningful analytics and manage the review process.

# FEEDHIVE – Anonymous Student Review System

## Project Title

**FEEDHIVE – Anonymous Student Review & Institutional Feedback Management System**

---

# Project Description

FEEDHIVE is a cloud-based web application developed to improve the feedback process in educational institutions. The system enables students to submit anonymous reviews about teachers and courses while providing teachers, principals, and administrators with role-specific dashboards to monitor performance and manage academic feedback efficiently.

The application eliminates the traditional paper-based review system and replaces it with a secure digital platform. Student identities remain anonymous, encouraging honest feedback while ensuring transparency and continuous improvement within the institution.

The project is built using modern web technologies with a cloud-hosted backend using Supabase and a frontend deployed on Netlify.

---

# Features

## Student Module

* Secure student login
* Anonymous review submission
* Teacher selection
* Course selection
* Rating-based feedback
* Textual comments
* Identity protection
* Responsive dashboard

---

## Teacher Module

* Teacher login
* View received reviews
* Performance statistics
* Average rating display
* Student comments
* Review analytics

---

## Principal Module

* Principal login
* Department-wise analytics
* Teacher performance overview
* Institutional review statistics
* Overall academic monitoring

**Current Status**

Teacher-to-Principal review workflow is currently not implemented.

---

## Admin Module

The Admin is the complete controller of the system.

Admin can

* Add Students
* Remove Students
* Add Teachers
* Remove Teachers
* Create Courses
* Edit Courses
* Delete Courses
* Create Departments
* Manage Review Questions
* Configure Rating Criteria
* View All Reviews
* Manage User Accounts
* Control Database Records
* Configure Institution Settings

The admin dashboard allows the application to be customized for different educational institutions without changing the application's source code.

---

## Dynamic Form Builder

The project includes a fully designed Form Builder.

Features include

* Create custom forms
* Add multiple question types
* Rearrange questions
* Edit questions
* Delete questions
* Configure required fields

**Current Status**

The frontend implementation is complete. The feature is fully functional and only requires a database connection to store the created forms permanently.

---

# Technologies Used

### Frontend

* HTML5
* CSS3
* JavaScript (ES6)

### Backend

* Supabase

### Database

* PostgreSQL (Supabase)

### API

* Supabase REST API

### Hosting

* Netlify (Frontend)
* Supabase Cloud (Backend)

---

# System Architecture

```
                Student
                   │
                   ▼
        HTML • CSS • JavaScript
             (Netlify Server)
                   │
                   ▼
            Supabase REST API
                   │
                   ▼
            Supabase Database
                   │
        Teacher • Principal • Admin
```

---

# Project Structure

```
FeedHive/

│── index.html
│── style.css
│── script.js
│── assets/
│── images/
│── supabase-schema.sql
│── admin-setup.js
│── check-admin-auth.js
│── README.md
```

---

# User Roles

### Student

* Submit anonymous reviews
* Select teachers
* Select courses
* Give ratings
* Write comments

---

### Teacher

* View reviews
* Monitor ratings
* Analyze feedback

---

### Principal

* View institutional reports
* Monitor departments
* Review teacher performance

---

### Admin

* Full system management
* User management
* Question management
* Course management
* Department management
* Database management

---

# Review Flow

```
Student

↓

Login

↓

Select Course

↓

Select Teacher

↓

Fill Review Form

↓

Give Rating

↓

Write Comments

↓

Submit Review

↓

Supabase Database

↓

Teacher Dashboard

↓

Principal Analytics

↓

Admin Dashboard
```

---

# Database

The project uses an external PostgreSQL database provided by Supabase.

The database stores

* Student information
* Teacher information
* Course information
* Review data
* Ratings
* Departments
* User authentication details

---

# API Integration

The application communicates with the backend using the Supabase REST API.

The API is responsible for

* Authentication
* Login verification
* Fetching data
* Saving reviews
* Updating records
* CRUD operations

---

# Hosting

## Frontend

Hosted using **Netlify**

Responsible for

* HTML
* CSS
* JavaScript
* Static files

---

## Backend

Hosted using **Supabase**

Responsible for

* Database
* Authentication
* REST API
* Data storage

---

# Advantages

* Anonymous feedback system
* Cloud-based storage
* Real-time data synchronization
* Role-based authentication
* Secure external database
* Responsive user interface
* Dynamic question management
* Dynamic course management
* Multi-institution support
* Easy deployment
* Scalable architecture

---

# Limitations

* Internet connection is required.
* Cannot operate offline.
* Depends on Supabase server availability.
* Teacher-to-Principal review workflow is currently unavailable.
* Dynamic Form Builder is not yet connected to the database for permanent storage.

---

# Security Features

* Anonymous review submission
* Role-based authentication
* Cloud database security
* Session management
* Secure API communication
* User access control

---

# Application Scope

The system can be deployed in

* Schools
* Colleges
* Universities
* Coaching Institutes
* Private Educational Organizations
* Training Centers

---

# Future Scalability

The project has been designed with a modular architecture, making it easy to extend without changing the core frontend. New institutions, departments, courses, and review questions can be added through the Admin Panel. Additional modules can also be integrated by connecting new database tables and APIs, allowing the system to scale as organizational requirements grow.

---

# Requirements

## Software

* Modern Web Browser (Chrome, Edge, Firefox)
* Internet Connection
* Netlify
* Supabase

---

## Hardware

* Minimum 4 GB RAM
* Dual-Core Processor
* 500 MB Free Storage
* Stable Internet Connection

---

# Installation

1. Clone the repository.

```bash
git clone https://github.com/yourusername/feedhive.git
```

2. Navigate to the project folder.

```bash
cd feedhive
```

3. Configure your Supabase project.

* Create a new Supabase project.
* Import the provided `supabase-schema.sql`.
* Add your Supabase URL and Anon Key in the JavaScript configuration.

4. Deploy the frontend on Netlify or run it locally using a web server.

---

# Key Highlights

* Anonymous Student Feedback
* Role-Based Dashboards
* Cloud Database
* Supabase Authentication
* REST API Integration
* Dynamic Question Management
* Dynamic Course Management
* Responsive Design
* Admin Control Panel
* Multi-Institution Support
* External Database Integration
* Form Builder Module

---

# Conclusion

FEEDHIVE is a modern web-based anonymous student review platform that digitizes the academic feedback process through a secure, cloud-based architecture. Built with HTML, CSS, JavaScript, SQL, Supabase, and Netlify, it provides dedicated dashboards for students, teachers, principals, and administrators while ensuring anonymous feedback and centralized data management. Its modular design, role-based access control, dynamic configuration capabilities, and cloud infrastructure make it a practical, scalable, and adaptable solution for educational institutions seeking to improve teaching quality and institutional transparency.
