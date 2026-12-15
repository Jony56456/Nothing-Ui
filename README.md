# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.




# Nothing UI

A frontend project I've been working on, inspired by Nothing's website and design.

I built this project using React and Tailwind CSS. The main focus was to recreate the minimal look and feel while adding my own components and interactions.

## Built With

- React
- JavaScript
- Tailwind CSS
- Vite
- GSAP
- React Router

## Features

- Home page
- Product collections
- Product details pages
- Product color selection
- Responsive layout
- Smooth animations
- Reusable components
- JSON-based product data

## Getting Started

Follow these steps to run the project on your local machine.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- npm (comes with Node.js)
- Git

### Installation

**1. Clone the repository**

Open your terminal and run:

```bash
git clone https://github.com/Jony56456/Nothing-Ui.git
```

**2. Navigate to the project folder**

```bash
cd Nothing-Ui
```

**3. Install dependencies**

```bash
npm install
```

This will install all the required packages listed in `package.json`.

**4. Start the development server**

```bash
npm run dev
```

**5. Open in your browser**

After starting the development server, Vite will provide a local URL in your terminal.

Usually:

```text
http://localhost:5173/
```

Open this URL in your browser to view the project.

### Production Build

To create an optimized production build, run:

```bash
npm run build
```

The generated files will be available in the `dist` folder.

### Preview Production Build

To preview the production build locally:

```bash
npm run preview
```

## Project Structure

```text
Nothing-Ui/
├── public/
├── src/
├── package.json
├── package-lock.json
├── index.html
├── vite.config.js
└── README.md
```

## Repository

GitHub: [https://github.com/Jony56456/Nothing-Ui](https://github.com/Jony56456/Nothing-Ui)

## Author

Saifur Rahman Johny

Made with React.
