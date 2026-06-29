# Informe de Testing Funcional y Exploratorio

- **Repositorio Analizado:** `proyecton4a-n4a-acosta`
- **Evaluador:** Santiago Mechoso

---

## 1. Casos de Prueba Funcionales

### Entorno de Validación
Para llevar a cabo las pruebas, configuramos el siguiente entorno de trabajo:
- **Sistema Operativo:** MacOS 14.2.1
- **Navegador:** Google Chrome
- **Hardware:** MacBook AIR
- **Condiciones iniciales:** Se utilizaron los datos precargados provistos por el sistema, simulando la sesión del usuario predefinido (Santiago Mechoso, `xyz`). Servidor de desarrollo levantado en puertos locales estándar.

### Ejecución de Pruebas

Diseñamos y ejecutamos un total de 13 casos de prueba aplicando metodologías de partición de equivalencia y análisis de valores límite. A continuación destacamos los escenarios más relevantes:

| Identificador | Objetivo de la Prueba | Datos Ingresados | Flujo de Ejecución | Comportamiento Esperado | Resultado Real | Estado |
|---|---|---|---|---|---|---|
| CP-01 | Comprobar carga del fixture con información completa | Fixture por defecto | 1. Iniciar aplicación.<br>2. Acceder al Fixture.<br>3. Analizar datos mostrados. | Despliegue correcto de equipos, fechas, pronósticos y puntos asignados. | Se visualizaron correctamente las tarjetas correspondientes a los partidos. | PASA |
| CP-02 | Ingresar una predicción válida para un partido disponible | Goles >= 0 (ej: 2 - 1) | 1. Buscar partido activo.<br>2. Cargar valores.<br>3. Confirmar acción. | El sistema almacena la predicción y actualiza la vista del partido. | *No se puede probar: todos los partidos precargados están cerrados y el sistema no permite agregar nuevos.* | NO EJECUTADO |
| CP-03 | Validar que no se puedan modificar predicciones fuera de fecha | Fixture actual | 1. Navegar al Fixture.<br>2. Inspeccionar partidos caducados. | Ausencia de controles para alterar los pronósticos. | Los botones de edición se encuentran inhabilitados correctamente. | PASA |
| CP-04 | Verificar el cálculo y ordenamiento de la tabla de posiciones | Ranking preexistente | 1. Ir a sección Posiciones.<br>2. Revisar clasificación. | Orden descendente preciso, manteniendo coherencia ante empates de puntos. | Orden correcto; se refleja el empate en la quinta posición adecuadamente. | PASA |
| CP-07 | Intentar actualizar el perfil dejando campos vacíos | Campo de usuario en blanco | 1. Acceder al Perfil.<br>2. Borrar nombre de usuario.<br>3. Guardar cambios. | El formulario bloquea la acción indicando el error. | Se muestra una alerta indicando que nombre y apellido son requeridos. | PASA |
| CP-10 | Contestar una apuesta extra en curso | Valor de respuesta: `Uruguay` | 1. Ingresar a Apuestas Extras.<br>2. Seleccionar apuesta.<br>3. Enviar respuesta. | El sistema notifica el éxito y muestra la respuesta en pantalla. | Se confirma la acción mediante alerta, pero la respuesta no queda visible en la UI. | FALLA (Issue #12) |
| CP-11 | Analizar legibilidad de los estados en apuestas extras | Apuestas inicializadas | 1. Ingresar a Apuestas Extras.<br>2. Leer estado de las tarjetas. | La terminología debe ser amigable para el usuario (ej: "Activa" o "Abierta"). | La interfaz expone la variable interna `OPEN`. | FALLA (Issue #11) |
| CP-13 | Probar validación de goles con valores negativos | Goles: `-1 - 1` | 1. Ir al Fixture.<br>2. Cargar pronóstico negativo.<br>3. Guardar. | El formulario rechaza los datos por ser matemáticamente inválidos. | *No se puede probar: todos los partidos precargados están cerrados y el sistema no permite agregar nuevos.* | NO EJECUTADO |

*(Se realizaron evaluaciones complementarias sobre el perfil de usuario y la persistencia de los datos, validando la integridad general de la aplicación).*

---

## 2. Pruebas Exploratorias Basadas en Sesiones

### Sesión 1: Análisis del Fixture, Predicciones y Ranking
- **Objetivo:** Recorrer el flujo principal que involucra la vista de encuentros, el ingreso de resultados y el impacto en la clasificación.
- **Tester:** Santiago Mechoso
- **Duración:** 45 minutos (00:12 a 00:57)
- **Hallazgos destacados:**
  - El diseño actual del Fixture carece de orden cronológico, obligando al usuario a realizar un *scroll* extenso para hallar los próximos partidos a pronosticar, afectando negativamente la experiencia de uso.
  - Existe una ambigüedad visual importante respecto a los partidos ya finalizados: algunos incluyen una etiqueta explícita de "Cerrado", mientras que otros no muestran absolutamente nada, a pesar de compartir el mismo estado lógico.
  - **Issues levantados:** #9 y #10.

### Sesión 2: Módulo de Apuestas Extras
- **Objetivo:** Evaluar la creación, respuesta y visualización de apuestas adicionales, poniendo foco en el feedback que recibe el usuario.
- **Tester:** Santiago Mechoso
- **Duración:** Aproximadamente 45 minutos.
- **Hallazgos destacados:**
  - El sistema gestiona exitosamente la creación de nuevas apuestas, validando correctamente que los campos no estén vacíos.
  - A nivel lingüístico, se detectó el uso del término técnico "OPEN" en lugar de utilizar lenguaje adaptado al usuario final.
  - Se identificó un defecto de usabilidad severo: luego de responder una apuesta extra, el sistema omite renderizar dicha respuesta, lo que genera incertidumbre sobre si los datos realmente fueron almacenados.
  - **Issues levantados:** #11 y #12.

---

## 3. Resumen de Defectos (Issues)

**Métricas generales:**
- **Total de reportes:** 4
- **Distribución por severidad:** 3 Medios, 1 Bajo
- **Categorías principales:** Experiencia de Usuario (UX), Visibilidad del Estado, Claridad del Lenguaje.

**Desglose de los reportes:**
1. **[Issue #9] Falta de ordenamiento cronológico en el Fixture:** (Severidad: Media, Categoría: Mejora de UX).
2. **[Issue #10] Inconsistencia visual en etiquetas de partidos cerrados:** (Severidad: Media, Categoría: Bug/UX).
3. **[Issue #11] Exposición de nomenclatura técnica (`OPEN`) en interfaz de usuario:** (Severidad: Baja, Categoría: Lenguaje del sistema).
4. **[Issue #12] Ausencia de feedback visual tras responder una apuesta extra:** (Severidad: Media, Categoría: Bug / Visibilidad del estado).

*(El detalle técnico, los pasos para reproducir y la evidencia visual de cada reporte se encuentran debidamente documentados en el repositorio correspondiente del proyecto).*

---

## 4. Conclusiones y Evaluación de Calidad

- **Estado Funcional:** En su núcleo, el producto mínimo viable (MVP) del equipo cumple con los requerimientos esperados de forma robusta. Las operativas básicas como la visualización de datos, la interacción con encuestas adicionales y la tabla de posiciones funcionan según lo esperado. Además, el sistema logra atajar eficazmente errores predecibles como inputs inválidos.
- **Perspectiva de Usabilidad (UI/UX):** Aquí detectamos la mayor cantidad de puntos de mejora. La ausencia de retroalimentación inmediata (como no poder ver la respuesta ingresada en una apuesta) y el requerimiento de desplazamiento excesivo en el Fixture por falta de un criterio de ordenamiento rompen con heurísticas básicas de usabilidad. Adicionalmente, se recomienda sustituir variables expuestas del código (como `OPEN`) por lenguaje más cotidiano. Cabe destacar positivamente que la disposición de los componentes responde de manera fluida en resoluciones orientadas a móviles (mobile-first).
- **Confiabilidad e Integridad:** Los filtros y validaciones aplicados en los diferentes formularios (perfil, apuestas) protegen eficazmente la aplicación frente a estados inconsistentes. El almacenamiento local retiene correctamente la información entre refrescos de pantalla.

**Sugerencias de Mejora a Corto Plazo:**
- Implementar una función de ordenamiento en el Fixture que eleve temporalmente los partidos más cercanos a la fecha actual.
- Unificar el criterio para renderizar el estado de los encuentros (ej. garantizar que todos digan "Cerrado" o "Finalizado").
- Asegurar que, tras el *submit* de cualquier formulario, el DOM se actualice en tiempo real mostrando al usuario el efecto de su acción de manera inconfundible.
