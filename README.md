# FORMA | Online Registration Platform

### A smarter way to manage the registration experience.

FORMA is a modern and interactive registration web application built with React. It provides a structured four-step workflow that makes collecting, managing, and reviewing candidate information simple and intuitive.

---

## Overview

FORMA is designed to streamline the online registration process through a clean interface and an organized user journey.

Instead of presenting users with a long and overwhelming form, the application divides registration into four logical stages, allowing candidates to complete their information progressively and review their details before submission.

The project demonstrates practical front-end development concepts, including reusable React components, state management, dynamic form fields, event handling, and form validation.

## Key Features

- **Four-Step Registration Workflow:** A structured process covering personal information, account details, education, and final confirmation.
- **Personal Information Management:** Collects candidate details, contact information, address, and optional profile photo.
- **Account Configuration:** Includes username creation, password confirmation, and password visibility controls.
- **Education & Training Profile:** Collects academic background, training preferences, technical skills, and programming experience.
- **Dynamic Diploma Management:** Allows candidates to add and remove educational qualifications.
- **Interactive Form Validation:** Checks required information and validates entries before moving to the next stage.
- **File Upload Management:** Supports profile images in JPG/PNG format and CV documents in PDF format, with file size restrictions.
- **Application Preview:** Allows candidates to review their entered information throughout the registration process.
- **Progress Navigation:** Provides clear navigation between registration stages.
- **Registration Confirmation:** Displays a confirmation message after successful submission.
- **Form Reset:** Allows users to restart the registration process.

## Registration Workflow

| Step | Section | Description |
|:---:|---|---|
| 01 | Personal Information | Personal details, contact information, and profile photo. |
| 02 | Account & Security | Username and password configuration. |
| 03 | Education & Training | Academic background, technical skills, and training preferences. |
| 04 | Review & Confirmation | Application summary and registration confirmation. |

## Technology Stack

| Technology | Purpose |
|---|---|
| React 19 | Building reusable and interactive UI components. |
| JavaScript ES6+ | Application logic and dynamic interactions. |
| HTML5 | Structuring the application. |
| CSS3 | Styling and interface layout. |
| Vite | Development server and build tooling. |
| ESLint | Code quality and consistency checks. |

## Project Architecture

```text
Forma-Registration/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── Champs.jsx
│   │   ├── Recap.jsx
│   │   └── Sidebar.jsx
│   │
│   ├── pages/
│   │   ├── Page1.jsx
│   │   ├── Page2.jsx
│   │   ├── Page3.jsx
│   │   └── Page4.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   ├── donnees.js
│   ├── validation.js
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── eslint.config.js
├── vite.config.js
└── README.md
```

## Screenshots

![Step 1](screenshots/etape1.png)

![Step 2](screenshots/etape2.png)

![Step 3](screenshots/etape3.png)

![Step 4](screenshots/etape4.png)


## Getting Started

Follow these instructions to install and run the project locally.

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/sara-karmach/Forma-Registration.git
```

**2. Navigate to the project directory**

```bash
cd Forma-Registration
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open the application**

Open the local development URL displayed in your terminal.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server. |
| `npm run build` | Generates the production build. |
| `npm run preview` | Previews the production build. |
| `npm run lint` | Checks the code using ESLint. |

## Technical Highlights

FORMA showcases several fundamental React development concepts:

- Functional components and component reusability.
- React Hooks and state management using `useState`.
- Props and component communication.
- Controlled form inputs.
- Conditional rendering.
- Dynamic lists and form field management.
- Event handling and user interactions.
- Separation of validation logic into a dedicated module.
- Reusable input, selection, radio, checkbox, and upload components.

## Project Scope

FORMA is currently implemented as a front-end application. Form information is managed using React state during the active session.

No backend service, database integration, or persistent account authentication is currently implemented.

## Future Improvements

Potential enhancements for future versions include:

- Backend and database integration.
- Secure user authentication.
- Persistent registration records.
- Administrative dashboard for managing applications.
- Automated registration confirmation emails.

## Author

**Sara Karmach**

Front-End Development | React & JavaScript

---

*FORMA — Making online registration simpler, clearer, and more intuitive.*

