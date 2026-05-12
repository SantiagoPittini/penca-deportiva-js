# ESTE INFORME DEBE SER ENTREGADO POR GESTIÓN

# Informe Académico 1

## Repositorio Git

* Explicar cómo organizaron el repositorio.
* Describir la estrategia de branches usada (ej: `main`, `dev`, `feature/...`).
* Incluir pautas de commits (ej: conventional commits).
* Referenciar el README: qué contiene (objetivos, instrucciones de instalación, etc.).
* Evidencia (capturas o enlaces) de la estructura.
* Explicar y justificar que comandos de Git se utilizaron para el desarrollo del obligatorio

---

## Investigación

* Métodos de investigación utilizados y justificación de los métodos utilizados (ejemplo: entrevistas, encuestas, análisis documental, ingeniería reversa, personas de usuario, etc.)
* Presentar los hallazgos clave que fundamentan el proyecto.
* Justificar por qué la investigación respalda las decisiones de requisitos.
* Mostrar que fue exhaustiva (varias fuentes, más de un método).

---


## RF & RNF (Requisitos Funcionales y No Funcionales)

* Listar claramente los **Requisitos Funcionales (RF)**: qué debe hacer el sistema.
* Listar los **Requisitos No Funcionales (RNF)**: calidad, seguridad, rendimiento, usabilidad, restricciones de dominio, etc.
* Priorizar los requisitos (ej: MoSCoW, numeración).
* Asegurarse de que estén completos y sin ambigüedad.

---

## User Stories & Use Cases

* **User Stories (US):** Definidas con el formato *Como \[actor] quiero \[acción] para \[beneficio]*.
* Incluir criterios **INVEST** (independientes, negociables, valiosos, estimables, pequeños, testeables).
* Priorizar las US.
* **Use Cases (UC):** Diagramas o descripciones con actores, escenarios principales y alternativos.
* Incluir **bocetos de interfaz de usuario.**

---

## Modelo de Dominio

* Presentar un **Modelo Entidad-Relación (MER)** o **diagrama UML de clases**.
* Definir los conceptos principales y sus relaciones.
* Explicar brevemente cada entidad/concepto.

---

## Verificación y Validación

* **Verificación:** describir cómo comprobaron que los RF/RNF cumplen con lo especificado (revisiones, checklist, trazabilidad).
* **Validación:** actividades con usuarios (feedback de encuestas, entrevistas, prototipos).
* Mostrar resultados obtenidos y cómo influyeron en futuras mejoras al proyecto.

---

## Descripción del Trabajo Individual

* Detallar el trabajo de cada integrante:

  * Fechas
  * Actividades realizadas
  * Participantes
  * Cantidad de horas invertidas
* Incluir un cuadro o tabla con el resumen por persona (horas totales, tareas clave).

---

## Reflexión

* Reflexionar como equipo sobre:

  * Dinámica de trabajo y comunicación.
  * Dificultades y desafíos encontrados.
  * Qué funcionó bien y qué no.
  * Lecciones aprendidas hasta ahora.
* Mantener un tono crítico y constructivo, no sólo descriptivo.

## Wireframes

* Pantalla de Inicio:
    
    Es la pantalla inicial de la aplicación. Presenta un proceso de acceso simplificado con un diseño limpio, enfocándose en los campos para ingresar el usuario y la contraseña. Cuenta con dos botones principales, claros y directos, para iniciar sesión en el sistema o registrar una cuenta nueva.
* 

* Tabla de Posiciones
    
    Esta vista le permite al usuario seguir su rendimiento en el torneo. Se encuentra separada en dos secciones principales: la parte superior despliega la tabla de posiciones general, resaltando la ubicación del usuario actual, mientras que la sección inferior funciona como un registro histórico con los resultados oficiales ya confirmados.
* 

* Pantalla de Predicciones

    Es la vista principal de interacción para el usuario. Aquí se listan los partidos disponibles con un indicador de estado claro (abierto o cerrado). Los usuarios ingresan sus pronósticos numéricos en las casillas correspondientes y confirman su jugada mediante el botón de guardado, asegurando una carga de datos rápida y sin fricciones.
* 

* Menú de gestión de partidos

    Es el panel de control con acceso exclusivo para el administrador. Desde aquí se gestiona la actualización de los resultados oficiales. Los encuentros se organizan por grupos para facilitar la visualización, permitiendo al administrador cargar los goles y confirmar los resultados de forma eficiente para que impacten en el ranking general. En el mismo también se encuentra la opción de Agregar partido, botón que nos guiará a otro menú.
* 

* Menú de Crear partido
    
    Se trata de una ventana emergente diseñada para agilizar la configuración de nuevos encuentros. El formulario es directo y solicita únicamente la información esencial para el sistema: los equipos que se enfrentan y la fecha con la hora del partido, optimizando el tiempo de gestión del administrador.
* 

* Decisiónes y comentarios sobre los WireFrame

    Decidimos que fuese simple, intuitiva y fundamentalmente que no estuviese saturada de información, mostrando así únicamente lo necesario para cumplir las funcionalidades del sistema. El futbol es un deporte extenso en publico y la idea es que cualquier usuario pueda entender donde esta parado y que acciones puede realizar independientemente de su familiaridad con la aplicación o la tecnología.
    
    Decidimos mantener un estilo minimalista que ayuda que el interfáz se vea limpia. Utilizando colores Blanco y Negro para dar un contraste elegante, simple y no saturar la visión del usuario. Nos inspriamos en la app "UBER" para la utilización de colores e interfaces minimalistas, cómodos y efectivos.

    Nos pareció oportuno que el administrador pueda acceder al menú de creación de partidos mismamente en el menú de gestión de resultados para optimizar el acceso a las herramientas y evitar el tener que estar recorriendo distintas partes para acceder a herramientas del mismo carácter (ADMIN).
* 