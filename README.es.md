*Leer en otros idiomas: [English](README.md), [Español](README.es.md).*

# Serverless Sports Predictions SPA - Clean Architecture Showcase

Una aplicación web de página única (SPA) modular del lado del cliente, diseñada para orquestar predicciones de marcadores deportivos. Al operar de manera completamente serverless en el navegador, el proyecto demuestra la implementación de enrutamiento del lado del cliente, sesiones locales persistentes y un motor dinámico de cálculo de puntos con multiplicadores de puntuación.

El enfoque central de este proyecto es exhibir buenas prácticas de ingeniería de software, incluyendo el desacoplamiento de modelos de dominio de recursos externos, el aprovechamiento de patrones de diseño para separar la UI, la implementación de adaptadores de almacenamiento defensivos y el mantenimiento de una suite completa de pruebas automatizadas.

---

## 🛠️ Stack Tecnológico

- **Lógica Core**: JavaScript (ES6+ / ES Modules)
- **Estilos**: Sass / SCSS (Sistema personalizado de CSS variables y tokens de diseño Neo-Brutalistas)
- **Estructura y Maquetado**: HTML5 (Cumple con WCAG 2.1), Bootstrap 5.3
- **Persistencia Local**: Web LocalStorage API
- **Testing y Simulaciones**: Jest, JSDOM (`jest-environment-jsdom`)
- **Calidad y Formateo**: ESLint 9 (Flat Config), Prettier

---

## 📐 Arquitectura y Patrones

La aplicación está estructurada en capas verticales desacopladas para forzar la separación de conceptos, mejorar la capacidad de prueba y simplificar el mantenimiento a largo plazo:

```
[ UI Layer: index.html / render.js / main.js ]
                     │
                     ▼
  [ Service Layer: pencaApp.js (Facade) / auth.js / storage.js ]
                     │
                     ▼
[ Domain Layer: partido.js / pronostico.js / regla.js / usuario.js ]
```

### Límites de las Capas
1. **Capa de Dominio (`src/domain/`)**: Entidades de negocio puras orientadas a objetos (ej: `Partido`, `Usuario`, `Pronostico`, `Regla`) y sus manejadores de colecciones (ej: `PartidoList`, `ReglaList`). El dominio permanece completamente aislado, con cero dependencias de APIs del DOM o mecanismos de almacenamiento del navegador.
2. **Capa de Servicios (`src/interface/services/`)**: Orquesta la carga de datos y maneja las acciones de la aplicación.
   - **Patrón Facade (`pencaApp.js`)**: Sirve como el único punto de entrada unificado para que la UI interactúe con las entidades de dominio y manejadores de listas. Esto evita que la capa de interfaz maneje directamente asociaciones de negocio complejas.
   - **Adaptador de Almacenamiento Defensivo (`storage.js`)**: Envuelve las escrituras a `localStorage` dentro de bloques `try-catch` para proteger la aplicación ante excepciones de límite de cuota (`QuotaExceededError`) o restricciones de escritura en navegación privada.
3. **Capa de UI (`src/interface/ui/` y `main.js`)**: Maneja el enrutamiento del lado del cliente, la delegación de eventos, el renderizado de HTML a partir de modelos de datos y los enlaces de estilo.

---

## 🧪 Testing y Calidad

La resiliencia del sistema y la alta calidad del código se mantienen a través de un robusto flujo de pruebas automatizadas.

- **Suite de Pruebas Automatizadas**: Respaldada por **133 pruebas unitarias e integradas** que verifican los algoritmos de cálculo de puntos, flujos de autorización de usuarios, métodos de consulta de listas y escenarios de validación.
- **Simulación JSDOM**: Evalúa comportamientos similares a los de un navegador (estructuras DOM, delegación de eventos click, cambios de entrada de texto y menús desplegables de perfil) dentro de un ejecutor de pruebas amigable para la terminal.
- **Métricas de Calidad**:
  - **Declaraciones (Statements)**: **100%**
  - **Funciones (Functions)**: **100%**
  - **Líneas (Lines)**: **100%**
  - **Ramas (Branches)**: **99.6%** *(Una única rama muerta en `main.js` está documentada y conservada por motivos de seguridad).*

---

## 🧑‍💻 Mi Rol y Contribuciones

Lideré los esfuerzos de ingeniería de software y control de calidad de este proyecto, transformando una base de código prototipo en un producto de grado de producción listo para portafolio. Mis contribuciones clave incluyen:
- **Rediseño Arquitectónico**: Diseñé e implementé los límites arquitectónicos entre las capas de Dominio, Servicios y UI. Integré el **Patrón Facade** (`pencaApp.js`) para desacoplar las vistas de las estructuras de dominio y construí el envoltorio defensivo para la persistencia del navegador (`storage.js`).
- **Refactorización SOLID**: Limpié bloques de código, eliminé metadatos académicos, resolví violaciones al Principio de Responsabilidad Única (SRP) (ej: separando la asignación de puntos de la clase `Pronostico`) y corregí errores críticos de validación de constructores en la clase `Regla`.
- **Automatización de Pruebas y QA**: Configuré los entornos de prueba Jest y JSDOM desde cero. Escribí pruebas unitarias e integradas para el dominio, adaptadores de almacenamiento, tuberías de renderizado y el controlador principal, estableciendo una **suite de 133 pruebas** que garantiza una cobertura de código del **100%**.

---

## ⚙️ Instalación y Ejecución

Asegúrate de tener [Node.js](https://nodejs.org/) instalado (se recomienda v18+).

1. Clona el repositorio:
   ```bash
   git clone <url-del-repositorio>
   cd proyecton4a-pittini-mechoso
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Ejecuta la suite de pruebas automatizadas:
   ```bash
   npm test
   ```
4. Verifica el formato del código y las reglas de estilo:
   ```bash
   npm run lint
   npm run format
   ```
