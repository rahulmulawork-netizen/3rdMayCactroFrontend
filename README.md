# Cactro Frontend

A modern React frontend application built with Vite, providing fast development and optimized production builds.

## 🚀 Features

- **React 18** - Latest React with hooks and concurrent features
- **Vite** - Next-generation frontend tooling with instant HMR (Hot Module Replacement)
- **Fast Build Process** - Lightning-fast development and production builds
- **ESLint** - Code quality and consistency checks
- **Optimized Performance** - Automatic code splitting and tree-shaking

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

## 🛠️ Installation

1. Clone the repository:
```bash
git clone https://github.com/rahulmulawork-netizen/3rdMayCactroFrontend.git
cd 3rdMayCactroFrontend
```

2. Install dependencies:
```bash
npm install
```

## 💻 Development

Start the development server with HMR enabled:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## 🏗️ Build

Build the application for production:

```bash
npm run build
```

The optimized production bundle will be created in the `dist` directory.

## 📦 Build Tools & Plugins

This project uses the following official Vite plugins:

- **[@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react)** - Uses [Oxc](https://oxc.rs) for fast JavaScript parsing and transformation
- **[@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc)** - Uses [SWC](https://swc.rs/) as an alternative for React compilation

## ⚙️ Configuration

### ESLint

For production applications, we recommend enabling TypeScript with type-aware lint rules. Check out the [Vite TypeScript template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for more information.

### React Compiler

The React Compiler is not enabled by default due to its impact on development and build performance. To enable it, see the [React Compiler documentation](https://react.dev/learn/react-compiler/installation).

## 📚 Project Structure

```
src/
├── components/     # Reusable React components
├── pages/         # Page components
├── styles/        # Global and component styles
├── App.jsx        # Main App component
└── main.jsx       # Application entry point
```

## 🚀 Deployment

The built application can be deployed to any static hosting service:

- GitHub Pages
- Vercel
- Netlify
- AWS S3
- And many others

Simply upload the contents of the `dist` directory to your hosting provider.

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👤 Author

- **Rahul Mula** - [@rahulmulawork-netizen](https://github.com/rahulmulawork-netizen)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For issues and questions, please open an issue on the [GitHub repository](https://github.com/rahulmulawork-netizen/3rdMayCactroFrontend/issues).

---

**Happy coding! 🎉**
