# Hospital Management System (HMS)

A modern, comprehensive Hospital Management System built with Next.js 14, React, and Tailwind CSS. This application digitizes the core workflows of a hospital, providing role-based access for Administrators, Doctors, and Patients.

## Features

### Role-Based Access Control
The application features distinct dashboards and functionalities for three main user roles:

* **Administrator**: Full oversight of hospital operations.
  * Complete CRUD (Create, Read, Update, Delete) operations for managing doctors.
  * Appointment approval and doctor assignment workflow.
  * High-level statistical dashboard for hospital metrics.
* **Doctor**: Specialized portal for medical staff.
  * View assigned appointments in real-time.
  * Access patient records and recent prescriptions.
* **Patient**: Self-service portal for patients.
  * Browse available doctors and specialties.
  * Book appointments for requested dates and times.
  * View billing and lab reports.

### Key Workflows
* **End-to-End Appointment Booking**: A patient requests an appointment, the administrator reviews the request and assigns an appropriate doctor, and the assigned doctor immediately sees the patient in their queue.
* **Streamlined Authentication**: A secure login portal with built-in demo access, allowing quick evaluation of different user roles without requiring manual account creation.

## Technical Stack

* **Frontend Framework**: Next.js 14.1.6 (App Router)
* **UI Library**: React 18
* **Styling**: Tailwind CSS
* **Icons**: Lucide React
* **State Management**: React Context API & Client-side Storage
* **Development Environment**: Turbopack

## Architecture

The application follows a modular architecture:
* `src/app/`: Next.js App Router structure defining all page routes and distinct role-based sub-directories (`/admin`, `/doctor`, `/patient`).
* `src/components/`: Reusable UI components including layout elements (Sidebar, Header) and generic interface components (Cards, Badges, Modals).
* `src/lib/`: Core utilities including authentication context (`auth-context.tsx`) and the central data store (`store.ts`).

## Getting Started

### Prerequisites
* Node.js (version 18 or higher recommended)
* npm or yarn

### Installation
1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application
Start the development server:
```bash
npm run dev
```
Navigate to `http://localhost:3000` in your web browser.

## Demo Credentials

The application includes built-in demo accounts for testing purposes. Upon starting the application, you can use the "Quick Demo Access" buttons on the login page or manually enter the following credentials:

* **Admin Role**: `admin@saveetha.com` / `saveetha`
* **Doctor Role**: `arun@saveetha.com` / `arun`
* **Patient Role**: `patient@saveetha.com` / `patient`

## Future Enhancements
* Integration of a persistent production database (e.g., PostgreSQL or MongoDB) replacing the local data store.
* Real-time notification system via WebSockets.
* Expanding roles to include Nurses, Receptionists, and Pharmacy Staff.
* Comprehensive electronic medical records (EMR) management module.
