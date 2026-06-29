# Informe Académico 2

## Selección de Funcionalidades

En esta etapa del proyecto, nos enfocamos en implementar las funcionalidades núcleo (core) definidas como **Must have** en el Informe 1, asegurando que el flujo principal de la aplicación sea utilizable desde el inicio.

### Funcionalidades priorizadas

Las funcionalidades priorizadas fueron las siguientes:
1. **Registro y Login básico:** Permitir a los usuarios identificarse, separando roles entre "Usuario base" y "Administrador" (RF01).
2. **Visualización del Fixture:** Listado de partidos organizados por fases, mostrando el estado actual de cada uno (RF02, RF06).
3. **Ingreso de Pronósticos:** Interfaz para que los participantes ingresen sus predicciones antes de que los partidos comiencen (RF03, RF08).
4. **Gestión de Partidos (Admin):** Panel exclusivo para que el administrador pueda registrar resultados reales y agregar nuevos partidos (RF07).
5. **Cálculo de Puntos y Tabla de Posiciones:** Motor de reglas que asigna puntos automáticamente basado en aciertos y muestra el ranking general (RF04, RF05).

**Justificación de la selección:**
Esta selección se alinea con los objetivos generales del proyecto de construir un MVP (Minimum Viable Product) funcional de una "Penca" de fútbol. Como se detectó en la investigación de usuarios, el registro debía tener baja fricción y la tabla de posiciones es la pantalla más consultada. Sin el motor de cálculo de puntos y la interfaz de pronósticos, la aplicación carece de valor, por lo que estas features fueron indispensables.

### Funcionalidades postergadas
- **Detalle de pronósticos vs. resultado real (RF09 - Should):** Aunque mejora la experiencia, decidimos que el ranking general era más importante para el MVP.
- **Notificaciones (RF10, RF11 - Could):** Requieren integraciones adicionales (como Web Push o Service Workers) y la validación con usuarios indicó que no eran críticas para un uso inicial.

---

## Usabilidad y Accesibilidad

El diseño de la UI/UX se basó directamente en los wireframes desarrollados en la etapa anterior y en la validación realizada con los usuarios potenciales.

### Diseño UI/UX
- **Mobile-first:** La interfaz se construyó con un enfoque `mobile-first` utilizando **SCSS** y una estructura modular. Esto responde a la necesidad de los usuarios de consultar rápidamente la tabla de posiciones desde el celular.
- **Minimalismo y claridad:** Se implementaron tres vistas principales (Predicciones, Posiciones, Admin) para evitar sobrecargar al usuario, aplicando la heurística de Nielsen de "Estética y diseño minimalista".
- **Feedback del sistema:** Se añadieron alertas visuales al guardar pronósticos o registrar resultados, cumpliendo con la heurística de "Visibilidad del estado del sistema".

### Accesibilidad (WCAG)
Para cumplir con los estándares de accesibilidad (RNF02), implementamos lo siguiente:
- **Contraste de colores:** Verificamos el contraste entre textos y fondos para asegurar la legibilidad, apuntando al nivel AA.
- **Independencia del color:** Los estados de los partidos (abierto/cerrado) y los aciertos en los pronósticos se comunican tanto con colores (verde/rojo) como con texto explícito ("ABIERTO", "CERRADO") para no excluir a personas con daltonismo.
- **Etiquetas y estructura semántica:** Se utilizaron etiquetas HTML semánticas (`<header>`, `<main>`, `<section>`) y atributos `aria-label` en botones y controles para facilitar la navegación con lectores de pantalla.

<img width="2874" height="1608" alt="image" src="https://github.com/user-attachments/assets/0cfe3850-7286-4fcd-a177-86b81fd41453" />
<img width="744" height="578" alt="Screenshot 2026-06-29 at 18 40 26" src="https://github.com/user-attachments/assets/44c50146-5214-4694-bd61-4c4df062d10b" />
<img width="439" height="208" alt="Screenshot 2026-06-29 at 18 41 04" src="https://github.com/user-attachments/assets/458079f0-2e35-4109-a647-d993f77fed7d" />

---

## Calidad de código

Para asegurar un desarrollo mantenible y robusto, establecimos estándares de calidad desde el inicio del desarrollo técnico.

- **Separación de responsabilidades:** La arquitectura del código separa estrictamente la capa de presentación (UI) de la lógica de negocio (Dominio). Los archivos en `src/domain` no tienen dependencias del DOM, y la lógica de renderizado se concentra en `src/interface/ui/render.js` y `src/interface/main.js`.
- **Análisis estático y formato:** 
  - Se configuró **ESLint** para identificar y reportar patrones problemáticos de código. Configuramos advertencias para evitar funciones demasiado largas (`max-statements`: 15) o anidamientos profundos (`max-depth`: 3).
  - Se implementó **Prettier** integrado con ESLint para unificar el formato del código automáticamente (`npm run format`), evitando debates sobre estilo de código.
- **Estilos:** Se utilizó SASS (`.scss`) dividiendo los estilos en variables, base y componentes para un CSS limpio, modular y mantenible.

---

## Pruebas Unitarias

El testing unitario fue un pilar fundamental para garantizar la fiabilidad del motor de reglas y la lógica de dominio. 

- **Alcance:** Se priorizó el testing de la capa de dominio (`src/domain/`) y los servicios de la interfaz (`src/interface/services/`), asegurando que entidades como Partido, Regla, Pronostico, y los gestores de la aplicación (PencaApp, Auth) funcionen correctamente de forma aislada.
- **Herramienta:** Utilizamos el framework **Jest** con soporte para ES Modules experimentales (`--experimental-vm-modules`).
- **Cobertura:**
  - **Dominio:** Logramos una **cobertura del 100%** (Statement, Branch, Function, Line) en los archivos críticos de la lógica de negocio (`country.js`, `partido.js`, `pronostico.js`, `regla.js`, `usuario.js` y sus respectivas listas).
  - **General:** El proyecto global alcanzó un **92.41% en Statements** y **92.61% en Lines**, con más de 90 tests ejecutados.
- **Casos contemplados:** Se testearon tanto los caminos felices (ej. cálculo correcto de un acierto exacto) como casos de borde (ej. intentos de modificar partidos ya finalizados, puntajes negativos inexistentes, etc.).

<img width="917" height="698" alt="Screenshot 2026-06-29 at 18 42 05" src="https://github.com/user-attachments/assets/848edb76-b658-408d-8dca-d76b7b525bc9" />

---

## Descripción del Trabajo Individual

A continuación se detalla el trabajo realizado por cada integrante, las horas dedicadas y las tareas asumidas para esta entrega:

### Santiago Mechoso

| Fecha | Tarea | Horas |
|---|---|---|
| 21 de junio | Implementación inicial y conexión de UI con JS, desarrollo de HTML y SCSS base | 4 hs |
| 21 de junio | Refactor de clases de dominio para integrarlas con el flujo de PencaApp y Auth | 3 hs |
| 22 de junio | Implementación del sistema de testing unitario usando Jest | 2 hs |
| 22 de junio | Desarrollo de las pruebas unitarias para todas las clases y listas (Dominio y Services) | 5 hs |
| 26 de junio | Revisión de calidad de código, formato con Prettier y resolución de warnings de ESLint | 2 hs |
| **Total** | | **16 hs** |

### Santiago Pittini

| Fecha | Tarea | Horas |
|---|---|---|
| 7 de junio | Desarrollo inicial de clases de Dominio: Usuario, UsuarioList, Partido, PartidoList | 4 hs |
| 8 de junio | Implementación del cálculo de ganador y obtención de diferencia de goles en Partido | 3 hs |
| 8 de junio | Implementación de clases Pronostico, Regla y lógica de asignación de puntos | 5 hs |
| 15 de junio | Revisión y merge final de la lógica de negocio hacia la rama de integración | 2 hs |
| 27 de junio | Redacción final de documentación | 2 hs |
| **Total** | | **16 hs** |

### Resumen de Trabajo

| Integrante | Horas totales | Tareas Clave |
|---|---|---|
| Santiago Mechoso | 16 hs | Interfaz gráfica, CSS/SCSS, integración UI-Dominio, Testing (Jest), Calidad de código |
| Santiago Pittini | 16 hs | Lógica de dominio, Clases base, Motor de cálculo de puntajes y Reglas, Documentación |
| **Total equipo** | **32 hs** | |

---

## Reflexión

### Dinámica y comunicación
El equipo mantuvo la dinámica de trabajo remoto utilizada en la primera etapa, con comunicación constante por Discord. Dado que en esta fase se dividió fuertemente el trabajo entre "Lógica de negocio" (Santiago P.) e "Interfaz/Integración/Testing" (Santiago M.), fue fundamental el uso estricto de GitHub para no pisar el trabajo del otro.

### Desafíos técnicos y resolución de problemas
El mayor desafío técnico fue la conexión entre la lógica pura orientada a objetos creada en la primera etapa del sprint y la interfaz del usuario. Al intentar plasmar las entidades en el DOM surgieron complicaciones sobre cómo gestionar el estado global. Lo resolvimos implementando un servicio centralizado (`PencaApp.js`) que maneja la memoria y las instancias de las listas, sirviendo como intermediario entre los eventos del navegador y el dominio.

Otro desafío fue la configuración inicial de Jest para soportar ES Modules nativos (import/export), lo cual requirió ajustes en los scripts de `package.json` (`--experimental-vm-modules`).

### Aprendizajes respecto a la entrega anterior
En la entrega anterior aprendimos que definir interfaces y alcances antes de codificar nos ahorraba tiempo. Esto se reflejó en que la lógica de dominio fue programada rápido gracias al modelo de entidades (MER) previamente diseñado. También mejoramos en la división del trabajo: al tener contratos claros, un integrante pudo desarrollar los tests al mismo tiempo que el otro terminaba detalles de UI, paralelizando el esfuerzo.

### Mejoras para futuras etapas
- **Automatización (CI/CD):** Nos gustaría implementar GitHub Actions para que el linting (`npm run lint`) y los tests (`npm run test`) se ejecuten automáticamente en cada Pull Request, evitando que se mergeen advertencias o tests rotos por error.
- **Componentización avanzada:** El archivo `render.js` concentra mucha lógica de manipulación del DOM. Para escalar la aplicación, sería ideal explorar Web Components nativos o un framework más robusto para desacoplar mejor las vistas.
