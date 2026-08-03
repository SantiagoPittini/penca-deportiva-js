*Read this in other languages: [English](README.md), [Español](README.es.md).*

# Serverless Sports Predictions SPA - Clean Architecture Showcase

A modular, client-side Single Page Application (SPA) designed to orchestrate interactive sports scores predictions. Operating entirely serverless in the browser, the project showcases the implementation of client-side routing, localized persistent sessions, and a dynamic points calculation engine with score multipliers.

The focus of this project is to demonstrate software engineering best practices, including decoupling domain models from external resources, leveraging design patterns for UI separation, implementing defensive data-saving adapters, and maintaining a comprehensive automated test suite.

---

## 🛠️ Tech Stack

- **Core Logic**: JavaScript (ES6+ / ES Modules)
- **Styling**: Sass / SCSS (Custom Neo-Brutalist design tokens and CSS variables)
- **Layout & Layout Scaffolding**: HTML5 (WCAG 2.1 Compliant), Bootstrap 5.3
- **Local Persistence**: Web LocalStorage API
- **Testing & Mocking**: Jest, JSDOM (`jest-environment-jsdom`)
- **Linting & Formatting**: ESLint 9 (Flat Config), Prettier

---

## 📐 Architecture & Patterns

The application is structured into distinct, decoupled vertical layers to enforce separation of concerns, improve testability, and simplify long-term maintenance:

```
[ UI Layer: index.html / render.js / main.js ]
                     │
                     ▼
  [ Service Layer: pencaApp.js (Facade) / auth.js / storage.js ]
                     │
                     ▼
[ Domain Layer: partido.js / pronostico.js / regla.js / usuario.js ]
```

### Layer Boundaries
1. **Domain Layer (`src/domain/`)**: Pure, object-oriented business entities (e.g., `Partido`, `Usuario`, `Pronostico`, `Regla`) and their collection managers (e.g., `PartidoList`, `ReglaList`). The domain remains completely isolated, with zero dependencies on DOM APIs or browser storage mechanisms.
2. **Service Layer (`src/interface/services/`)**: Orchestrates data loading and handles application actions.
   - **Facade Pattern (`pencaApp.js`)**: Serves as the single unified entry point for the UI to interact with the underlying domain entities and list managers. This prevents the UI layer from directly managing complex business associations.
   - **Defensive Storage Adapter (`storage.js`)**: Wraps writes to `localStorage` inside `try-catch` blocks to protect the application from storage limit exceptions (`QuotaExceededError`) or private navigation write restrictions.
3. **UI Layer (`src/interface/ui/` and `main.js`)**: Handles client-side routing, event delegation, HTML rendering from data models, and styling binds.

---

## 🧪 Testing & Quality

High code quality and system resilience are maintained through a robust automated testing pipeline.

- **Automated Test Suite**: Backed by **133 unit and integration tests** verifying score calculation algorithms, user authorization flows, list query methods, and validation scenarios.
- **JSDOM Simulation**: Evaluates browser-like behaviors (DOM structures, click event delegations, input changes, and profile dropdown menus) inside a terminal-friendly test runner.
- **Quality Metrics**:
  - **Statements**: **100%**
  - **Functions**: **100%**
  - **Lines**: **100%**
  - **Branches**: **99.6%** *(A single dead branch in `main.js` is documented and kept for safety).*

---

## 🧑‍💻 My Role & Contributions

I led the software engineering and quality assurance efforts for this project, transforming a prototype code base into a production-grade, portfolio-ready product. My key contributions include:
- **Architectural Redesign**: Designed and implemented the architectural boundaries between the Domain, Services, and UI layers. I integrated the **Facade Pattern** (`pencaApp.js`) to decouple views from domain structures and built the defensive wrapping for browser persistence (`storage.js`).
- **SOLID Refactoring**: Cleaned code blocks, removed academic metadata, resolved Single Responsibility Principle (SRP) violations (e.g., separating point assignment orchestrations from the `Pronostico` class), and corrected core constructor validation bugs in the `Regla` class.
- **Test Automation & QA**: Configured the Jest and JSDOM testing environments from scratch. I wrote unit and integration tests for the domain, storage adapters, rendering pipeline, and main controller, establishing a **133-test suite** that guarantees a **100% code coverage** baseline.

---

## ⚙️ Installation & Setup

Ensure you have [Node.js](https://nodejs.org/) installed (v18+ recommended).

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd proyecton4a-pittini-mechoso
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the automated test suite:
   ```bash
   npm test
   ```
4. Check code format and style rules:
   ```bash
   npm run lint
   npm run format
   ```
