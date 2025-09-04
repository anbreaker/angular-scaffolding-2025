# 🚀 angular-scaffolding-2025

A modern web application built with Angular 20, implementing the latest features such as Signals, zoneless architecture, and the new control flow syntax.

[![Angular](https://img.shields.io/badge/Angular-20.2.1-red.svg)](https://angular.io)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9.2-blue.svg)](https://typescriptlang.org)
[![Node.js](https://img.shields.io/badge/Node.js-22.19.0-green.svg)](https://nodejs.org)
[![ESLint](https://img.shields.io/badge/ESLint-9.20.0-4B32C3.svg)](https://eslint.org)

## ✨ Key Features

- **Modern Architecture**: Angular 20 with standalone components and Signals
- **Advanced Change Detection**: Support for zoneless architecture
- **Modern Control Flow**: `@if`, `@for`, `@switch` syntax (replaces `*ngIf`, `*ngFor`, `*ngSwitch`)
- **Material Design**: Angular Material 20 for consistent UI
- **Code Quality**: ESLint, Prettier, and Husky for consistent standards
- **Automatic JSON Formatting**: Automatic validation and formatting with `prettier-plugin-sort-json`

## 🛠️ Tech Stack

| Technology           | Version | Purpose                  |
| -------------------- | ------- | ------------------------ |
| **Angular**          | 20.2.1  | Frontend framework       |
| **TypeScript**       | 5.9.2   | Type-safe development    |
| **Angular Material** | 20.2.0  | UI components            |
| **RxJS**             | 7.8.2   | Reactive programming     |
| **ESLint**           | 9.20.0  | Linting and code quality |
| **Prettier**         | 3.6.2   | Code formatting          |
| **Husky**            | 9.1.7   | Git hooks                |

## 🏁 Quick Start

### Prerequisites

- Node.js 22.19.0+
- npm 10.9.3+

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd angular-scaffolding-2025

# Install dependencies
npm install
```

### Development Server

```bash
# Start development server
npm run dev
# or
npm start
```

Navigate to `http://localhost:4200/`. The application will automatically reload when you modify the source files.

## 🎨 JSON Formatting & Validation

This project includes automatic JSON formatting and validation using `prettier-plugin-sort-json` and ESLint.

### Features

- **Automatic key sorting**: JSON object keys are sorted alphabetically
- **Format on save**: JSON files are automatically formatted when you save in VS Code
- **Commit validation**: JSON files are validated and formatted during git commits
- **ESLint integration**: JSON files are validated with ESLint rules

## 📝 Available Scripts

| Script             | Description                                     |
| ------------------ | ----------------------------------------------- |
| `npm run dev`      | Start development server with dev configuration |
| `npm start`        | Start development server                        |
| `npm run build`    | Production build                                |
| `npm run watch`    | Development build with watch mode               |
| `npm run test`     | Run unit tests                                  |
| `npm run lint`     | Run ESLint on TypeScript and JSON files         |
| `npm run lint:fix` | Auto-fix ESLint issues where possible           |
| `npm run format`   | Format TypeScript, HTML, SCSS, and JSON files   |

## 🔧 Pre-commit Hooks

The project uses Husky and lint-staged to automatically:

1. **Environment Validation:**
   - Verify Node.js and npm versions
   - Check package-lock.json is in sync with package.json
   - Run TypeScript compilation check

2. **Code Quality:**
   - Run ESLint with auto-fix on staged files
   - Format staged files with Prettier
   - Validate JSON key ordering
   - Run security audit on package.json changes

3. **Commit Message Validation:**
   - Enforce conventional commit format: `type(scope): description`
   - Allowed types: feat, fix, docs, style, refactor, test, chore, perf, ci, build, revert

### Commit Message Examples

```md
✅ feat: add user authentication
✅ fix(auth): resolve login redirect issue
✅ docs: update README with setup instructions
✅ style: format code with prettier
```

## 🧪 Testing

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
npm run test
```

## 🚀 End-to-End Testing

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## 🏗️ Building

To build the project run:

```bash
npm run build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## 📁 Project Structure

```text
src/
├── app/
│   ├── components/         # Reusable components
│   ├── core/               # Singleton services, guards, interceptors
│   ├── i18n/               # Internationalization configuration
│   ├── pages/              # Feature pages and containers
│   ├── shared/             # Shared utilities and components
│   ├── app.config.ts       # Main application configuration
│   ├── app.routes.ts       # Route configuration
│   └── app.ts              # Root application component
├── assets/
│   └── svgs/               # SVG icons
├── environments/           # Environment configurations
└── styles/                 # Global styles and variables
    └── base/               # Base styles (colors, typography, etc.)
```

## 🏗️ Angular 20 Features

This project leverages the latest Angular 20 features:

- **Stable Signals API**: `effect()`, `linkedSignal()`, `toSignal()`
- **Zoneless Architecture**: Better performance without Zone.js
- **Modern control flow**: `@if`, `@for`, `@switch` instead of structural directives
- **Standalone components**: Modular architecture without NgModules
- **Enhanced SSR**: Incremental hydration for better performance

## 🏗️ Code Scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## 📚 Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

## 🤝 Contributing

1. Follow the established code style and conventions
2. Ensure tests pass: `npm run test`
3. Run linting: `npm run lint:fix`
4. Format code: `npm run format`
5. Write meaningful commit messages

---

_Generated with [Angular CLI](https://github.com/angular/angular-cli) version 20.2.0._

---

## 🇪🇸 Versión en Español

### ✨ Características Principales

- **Arquitectura Moderna**: Angular 20 con componentes standalone y Signals
- **Detección de Cambios Avanzada**: Soporte para arquitectura zoneless
- **Control de Flujo Moderno**: Sintaxis `@if`, `@for`, `@switch` (reemplaza `*ngIf`, `*ngFor`, `*ngSwitch`)
- **Material Design**: Angular Material 20 para una UI consistente
- **Calidad de Código**: ESLint, Prettier y Husky para estándares consistentes
- **Formato JSON Automático**: Validación y formato automático con `prettier-plugin-sort-json`

### 🛠️ Stack Tecnológico

| Tecnología           | Versión | Propósito                   |
| -------------------- | ------- | --------------------------- |
| **Angular**          | 20.2.1  | Framework frontend          |
| **TypeScript**       | 5.9.2   | Desarrollo type-safe        |
| **Angular Material** | 20.2.0  | Componentes UI              |
| **RxJS**             | 7.8.2   | Programación reactiva       |
| **ESLint**           | 9.20.0  | Linting y calidad de código |
| **Prettier**         | 3.6.2   | Formato de código           |
| **Husky**            | 9.1.7   | Git hooks                   |

### 🏁 Inicio Rápido

#### Prerequisitos

- Node.js 22.19.0+
- npm 10.9.3+

#### Instalación

```bash
# Clonar el repositorio
git clone <url-del-repositorio>
cd angular-scaffolding-2025

# Instalar dependencias
npm install
```

#### Servidor de Desarrollo

```bash
# Iniciar servidor de desarrollo
npm run dev
# o
npm start
```

Navega a `http://localhost:4200/`. La aplicación se recarga automáticamente cuando modificas los archivos fuente.

### 🎨 Formato JSON y Validación

Este proyecto incluye formato y validación automática de JSON usando `prettier-plugin-sort-json` y ESLint.

#### Características

- **Ordenamiento automático de claves**: Las claves de objetos JSON se ordenan alfabéticamente
- **Formato al guardar**: Los archivos JSON se formatean automáticamente al guardar en VS Code
- **Validación en commits**: Los archivos JSON se validan y formatean durante los commits de git
- **Integración ESLint**: Los archivos JSON se validan con reglas de ESLint

### 📝 Scripts Disponibles

| Script             | Descripción                                          |
| ------------------ | ---------------------------------------------------- |
| `npm run dev`      | Iniciar servidor de desarrollo con configuración dev |
| `npm start`        | Iniciar servidor de desarrollo                       |
| `npm run build`    | Compilación para producción                          |
| `npm run watch`    | Compilación de desarrollo con modo watch             |
| `npm run test`     | Ejecutar pruebas unitarias                           |
| `npm run lint`     | Ejecutar ESLint en archivos TypeScript y JSON        |
| `npm run lint:fix` | Auto-reparar problemas de ESLint donde sea posible   |
| `npm run format`   | Formatear archivos TypeScript, HTML, SCSS y JSON     |

### 🔧 Hooks de Pre-commit

El proyecto usa Husky y lint-staged para automáticamente:

1. **Validación de Entorno:**
   - Verificar versiones de Node.js y npm
   - Comprobar que package-lock.json esté sincronizado con package.json
   - Ejecutar verificación de compilación TypeScript

2. **Calidad de Código:**
   - Ejecutar ESLint con auto-fix en archivos staged
   - Formatear archivos staged con Prettier
   - Validar ordenamiento de claves JSON
   - Ejecutar auditoría de seguridad en cambios de package.json

3. **Validación de Mensajes de Commit:**
   - Aplicar formato de commit convencional: `type(scope): descripción`
   - Tipos permitidos: feat, fix, docs, style, refactor, test, chore, perf, ci, build, revert

#### Ejemplos de Mensajes de Commit

```md
✅ feat: agregar autenticación de usuario
✅ fix(auth): resolver problema de redirección en login
✅ docs: actualizar README con instrucciones de configuración
✅ style: formatear código con prettier
```

### 🧪 Pruebas

Para ejecutar las pruebas unitarias con el runner de pruebas [Karma](https://karma-runner.github.io), usa el siguiente comando:

```bash
npm run test
```

### 🚀 Testing End-to-End

Para testing end-to-end (e2e), ejecuta:

```bash
ng e2e
```

Angular CLI no viene con un framework de testing end-to-end por defecto. Puedes elegir uno que se adapte a tus necesidades.

### 🏗️ Compilación

Para compilar el proyecto ejecuta:

```bash
npm run build
```

Esto compilará tu proyecto y almacenará los artefactos de compilación en el directorio `dist/`. Por defecto, la compilación de producción optimiza tu aplicación para rendimiento y velocidad.

### 📁 Estructura del Proyecto

```text
src/
├── app/
│   ├── components/         # Componentes reutilizables
│   ├── core/               # Servicios singleton, guards, interceptors
│   ├── i18n/               # Configuración de internacionalización
│   ├── pages/              # Páginas y contenedores de características
│   ├── shared/             # Utilidades y componentes compartidos
│   ├── app.config.ts       # Configuración principal de la aplicación
│   ├── app.routes.ts       # Configuración de rutas
│   └── app.ts              # Componente raíz de la aplicación
├── assets/
│   └── svgs/               # Iconos SVG
├── environments/           # Configuraciones de entorno
└── styles/                 # Estilos globales y variables
    └── base/               # Estilos base (colores, tipografía, etc.)
```

### 🏗️ Características de Angular 20

Este proyecto aprovecha las últimas características de Angular 20:

- **Signals API estable**: `effect()`, `linkedSignal()`, `toSignal()`
- **Arquitectura Zoneless**: Mejor rendimiento sin Zone.js
- **Control de flujo moderno**: `@if`, `@for`, `@switch` en lugar de directivas estructurales
- **Componentes standalone**: Arquitectura modular sin NgModules
- **SSR mejorado**: Hidratación incremental para mejor rendimiento

### 🏗️ Scaffolding de Código

Angular CLI incluye herramientas poderosas de scaffolding de código. Para generar un nuevo componente, ejecuta:

```bash
ng generate component component-name
```

Para una lista completa de esquemáticos disponibles (como `components`, `directives`, o `pipes`), ejecuta:

```bash
ng generate --help
```

### 📚 Recursos Adicionales

Para más información sobre el uso de Angular CLI, incluyendo referencias detalladas de comandos, visita la página de [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli).

### 🤝 Contribuir

1. Sigue el estilo de código y convenciones establecidas
2. Asegúrate de que las pruebas pasen: `npm run test`
3. Ejecuta el linting: `npm run lint:fix`
4. Formatea el código: `npm run format`
5. Escribe mensajes de commit significativos

---

Generado con [Angular CLI](https://github.com/angular/angular-cli) version 20.2.0.
