
# WhatsInTheBill.AI - Bill Summaries

This project is an AI-powered web application that provides clear, accurate, and non-partisan summaries of official US government bills. It's designed to inform users with easy-to-understand information instead of confusing legal jargon.

This document will guide you through the process of setting up and running the project on your local machine for development and testing purposes.

## Table of Contents

1.  [Prerequisites](#prerequisites)
2.  [Getting Started](#getting-started)
3.  [Running the Application](#running-the-application)
4.  [Project Structure](#project-structure)
5.  [Technologies Used](#technologies-used)

---

## 1. Prerequisites

Before you begin, ensure you have the following software installed on your computer.

-   **Node.js and npm:** This project requires Node.js to run a local server. npm (Node Package Manager) comes bundled with Node.js.
    -   You can download it from [nodejs.org](https://nodejs.org/).
    -   To check if you have them installed, open your terminal or command prompt and run:
        ```bash
        node -v
        npm -v
        ```
-   **A Code Editor:** A source-code editor like [Visual Studio Code](https://code.visualstudio.com/) (recommended), Sublime Text, or Atom.
-   **A Web Browser:** A modern web browser like Google Chrome, Firefox, or Microsoft Edge.

## 2. Getting Started

Follow these steps to set up the project locally.

#### Step 1: Get the Project Files

First, you need to have the project files on your computer. If you received them as a ZIP file, unzip them to a location of your choice.

#### Step 2: Open the Project in Your Code Editor

Open the entire project folder in your code editor (e.g., Visual Studio Code). This will allow you to see the file structure and edit the code easily.

#### Step 3: Open a Terminal

Open a terminal or command prompt window inside the project's root directory. In VS Code, you can do this by going to `Terminal > New Terminal`.

**Important Note:** This project is set up to load its dependencies (like React) directly from a CDN via an `importmap` in `index.html`. Because of this, you **do not need to run `npm install`**.

## 3. Running the Application

Because the application uses ES modules (`import`/`export`), you cannot run it by simply opening the `index.html` file directly in your browser with a `file:///` path. You need to serve it using a local web server.

The easiest way to do this is using the `serve` package, which you can run directly without a global installation.

#### Step 1: Start the Local Server

In your terminal (while inside the project's root directory), run the following command:

```bash
npx serve
```

-   `npx` is a package runner tool that comes with npm. It will automatically download the `serve` package for one-time use and run it.
-   You might be prompted to install the `serve` package. Type `y` and press Enter to proceed.

#### Step 2: View the Application

Once the server starts, your terminal will display a message similar to this:

```
   ┌──────────────────────────────────────────────────┐
   │                                                  │
   │   Serving!                                       │
   │                                                  │
   │   - Local:            http://localhost:3000      │
   │   - On Your Network:  http://19.168.1.10:3000   │
   │                                                  │
   │   Copied local address to clipboard!             │
   │                                                  │
   └──────────────────────────────────────────────────┘
```

Open your web browser and navigate to the "Local" URL, which is typically **http://localhost:3000**.

You should now see the WhatsInTheBill.AI application running live in your browser!

#### Step 3: Stopping the Server

To stop the local server, go back to your terminal and press `Ctrl + C`.

## 4. Project Structure

Here is an overview of the key files and folders in the project:

```
/
├── components/
│   ├── icons/
│   │   └── (SVG icon components)
│   ├── App.tsx
│   ├── Header.tsx
│   ├── Footer.tsx
│   └── (Other UI components)
├── index.html       # The main HTML file and entry point for the browser.
├── index.tsx        # The main TypeScript file that renders the React app.
├── metadata.json    # Application metadata.
└── README.md        # This file.
```

-   `index.html`: The public-facing HTML file. It includes the CDN links for Tailwind CSS and the importmap for React.
-   `index.tsx`: The starting point of the React application. It finds the `root` div in `index.html` and renders the main `App` component into it.
-   `/components`: This directory contains all the reusable React components that make up the user interface.
-   `/components/icons`: A sub-directory specifically for SVG icons that have been converted into React components.

## 5. Technologies Used

-   **React:** A JavaScript library for building user interfaces.
-   **TypeScript:** A statically typed superset of JavaScript that adds types.
-   **Tailwind CSS:** A utility-first CSS framework for rapid UI development (used via a CDN).
-   **Serve:** A simple package for running a static file server.
