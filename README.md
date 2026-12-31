# FORMA | Smart Registration Platform

\<p align="center">   \<strong>A Structured. Interactive. Seamless Registration Experience.\</strong> \</p>

\<p align="center">   A modern front-end registration application designed to simplify information collection through an intuitive, multi-step user experience. \</p>

---

## Overview

**FORMA** is a modern registration platform developed to provide a clear, organized, and user-friendly registration process.

The application guides users through four structured stages, allowing them to enter personal details, configure account credentials, provide educational information, and review their application before confirmation.

Built with React, FORMA focuses on component-based architecture, interactive form elements, input validation, and a clean interface.

## Core Features

- **Multi-Step Registration:** A four-stage registration workflow with structured navigation.
- **Personal Profile Management:** Collects personal details, contact information, and profile photos.
- **Account Configuration:** Includes username creation, password confirmation, and password visibility controls.
- **Educational Information:** Captures academic background, training preferences, and programming skills.
- **Dynamic Data Management:** Allows users to add and remove educational qualifications.
- **Form Validation:** Validates required fields and checks input formats.
- **File Uploads:** Supports profile images and PDF CV documents with file type and size restrictions.
- **Application Preview:** Provides a summary of entered information before confirmation.
- **Registration Confirmation:** Displays a success message after completing the registration process.
- **Responsive Layout:** Adapts the interface to different screen sizes.

## Registration Process

| Stage | Module                | Description                                        |
| :---: | --------------------- | -------------------------------------------------- |
|   01  | Personal Information  | Personal details and contact information           |
|   02  | Account & Security    | Account identification and password setup          |
|   03  | Education & Training  | Academic profile, skills, and training preferences |
|   04  | Review & Confirmation | Application review and final confirmation          |

## Technology Stack

| Technology        | Role                                 |
| ----------------- | ------------------------------------ |
| React             | User interface development           |
| JavaScript (ES6+) | Application logic and interactivity  |
| HTML5             | Semantic application structure       |
| CSS3              | Layout and visual styling            |
| Vite              | Development server and build tooling |

## Project Structure

```text
FORMA/
│
├── public/
│
├── src/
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
├── eslint.config.js
└── README.md
```

## Getting Started

Follow the instructions below to run FORMA locally.

### Prerequisites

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

**3. Install project dependencies**

```bash
npm install
```

**4. Launch the development server**

```bash
npm run dev
```

**5. Open the application**

Visit the local development URL displayed in your terminal.

## Available Scripts

| Command           | Description                   |
| ----------------- | ----------------------------- |
| `npm run dev`     | Starts the development server |
| `npm run build`   | Creates a production build    |
| `npm run preview` | Previews the production build |
| `npm run lint`    | Runs ESLint checks            |

## Implementation Highlights

FORMA demonstrates the practical use of React concepts, including:

- Functional components and component reusability.
- React Hooks and state management with `useState`.
- Props for communication between components.
- Conditional rendering based on the current registration stage.
- Dynamic rendering of form fields and educational records.
- Event handling and controlled form inputs.
- Separation of validation logic from the user interface.

## Project Scope

FORMA is currently a front-end application. Registration information is managed through React state during the active application session. Backend integration, database storage, and persistent user authentication are outside the current project scope.

## Author

**Sara Karmach**

Front-End Developer | React & JavaScript

---

\<p align="center">
&#x20; \<strong>FORMA\</strong>
&#x20; \<br/>
&#x20; \<em>Making every registration experience simpler and more organized.\</em>
\</p>
