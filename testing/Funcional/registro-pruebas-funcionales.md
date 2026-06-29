# Registro de Ejecución Funcional

Este registro documenta los resultados obtenidos tras ejecutar los casos de prueba sobre la aplicación **Penca 2026**. Las validaciones se realizaron bajo un enfoque de **caja negra**, interactuando exclusivamente con la interfaz y sin manipular el código fuente subyacente.

---

## 1. Especificaciones de la Sesión

| Parámetro | Detalle |
| --- | --- |
| Plataforma | Penca 2026 |
| Target | proyecton4a-n4a-acosta |
| Modalidad | Validación funcional (Caja Negra) |
| Entorno SO | MacOS 14.2.1 |
| Navegador | Google Chrome |
| Arquitectura | MacBook AIR |
| Puerto de Trabajo | `http://localhost:50663` (Asignado dinámicamente) |
| Analista | Santiago Mechoso |
| Ejecución | 29/06/2026 |

---

## 2. Enfoque Táctico

Dirigimos el esfuerzo de QA hacia las áreas más críticas de la plataforma:
- Presentación de los encuentros y sus restricciones de tiempo.
- Consulta de posiciones globales.
- Actualización de perfil del usuario de prueba.
- Mecánicas de creación y resolución de apuestas especiales.
- Adaptabilidad gráfica a pantallas de celulares.

Como fue pautado académicamente, desestimamos las pruebas sobre el inicio de sesión y la carga administrativa de los resultados finales, dando por sentada la inyección de datos mockeados.

---

## 3. Detalle de Ejecución de Casos

### CP-01 - Comprobar carga del fixture con información completa
- **Propósito:** Certificar que el menú principal exponga correctamente toda la data deportiva.
- **Datos Inyectados:** Dataset predeterminado.
- **Flujo:** Cargar la web -> Seleccionar "Fixture" -> Revisar listado.
- **Resultado Esperado:** Se visualizan las banderas, marcadores, predicciones previas y puntuaciones correspondientes.
- **Resultado Obtenido:** El DOM renderizó 72 encuentros. Observamos distintivos claros para puntajes como `+6 pts`, `+3 pts` y `0 pts`.
- **Estado:** PASA

### CP-02 - Ingresar predicción numérica en partido habilitado
- **Propósito:** Validar que la interfaz permita guardar un nuevo pronóstico en un evento que aún no ocurrió.
- **Datos Inyectados:** Score `2 - 1`.
- **Flujo:** Buscar evento próximo -> Abrir Modal/Formulario -> Ingresar datos -> Confirmar.
- **Resultado Esperado:** El sistema notifica el éxito y actualiza la tarjeta visualmente.
- **Resultado Obtenido:** *No se pudo probar: todos los partidos precargados están cerrados y el sistema no permite agregar nuevos.*
- **Estado:** NO EJECUTADO

### CP-03 - Validar bloqueo de edición tras inicio de partido
- **Propósito:** Garantizar que los usuarios no puedan hacer trampa alterando pronósticos de partidos jugados.
- **Datos Inyectados:** Calendario al 29/06/2026.
- **Flujo:** Visualizar tarjetas de partidos cerrados y buscar el botón de edición.
- **Resultado Esperado:** El componente de interacción debe estar ausente o bloqueado.
- **Resultado Obtenido:** Efectivamente, no se encontraron botones de acción en ninguno de los partidos que ya expiraron cronológicamente.
- **Estado:** PASA

### CP-04 - Auditar ordenamiento y gestión de empates en el Ranking
- **Propósito:** Revisar que el algoritmo de clasificación respete el orden por puntos y trate justamente los empates de posición.
- **Datos Inyectados:** Tabla precargada (7 integrantes).
- **Flujo:** Ir a "Tabla de posiciones" y contrastar los valores.
- **Resultado Esperado:** Listado estrictamente descendente, fusionando puestos en caso de igualdad.
- **Resultado Obtenido:** Santiago Mechoso lidera con 36 puntos. En la quinta ubicación, los usuarios Martin Silva y Diego Ramos empatan con 15 puntos, reflejándose correctamente en la numeración.
- **Estado:** PASA

### CP-05 - Confirmar lectura de datos personales en vista Perfil
- **Propósito:** Asegurar que el sistema reconozca la sesión mockeada.
- **Datos Inyectados:** ID `xyz`.
- **Flujo:** Navegar hacia la sección "Perfil".
- **Resultado Esperado:** Renderizado de nombre, alias, correo y puntaje total.
- **Resultado Obtenido:** La interfaz mostró correctamente los datos: `xyz`, `Santiago`, `Mechoso`, `santiago@gmail.com` y `36 pts`.
- **Estado:** PASA

### CP-06 - Sobrescribir información del perfil exitosamente
- **Propósito:** Probar el formulario de actualización de datos.
- **Datos Inyectados:** Alias: `xyz-test`, Nombre: `Santiago Test`, Apellido: `Mechoso Test`.
- **Flujo:** Modificar las cajas de texto en el perfil y solicitar guardar.
- **Resultado Esperado:** Mensaje de confirmación y retención de los nuevos valores.
- **Resultado Obtenido:** Notificación visual informando "Perfil actualizado correctamente.".
- **Estado:** PASA

### CP-07 - Corroborar bloqueo al limpiar datos obligatorios del perfil
- **Propósito:** Impedir que la base de datos reciba perfiles anónimos o incompletos.
- **Datos Inyectados:** Borrado intencional del nombre de usuario.
- **Flujo:** Limpiar campo requerido y presionar guardar.
- **Resultado Esperado:** Falla del guardado acompañada de feedback explícito.
- **Resultado Obtenido:** El sistema devolvió la advertencia "Error: El nombre de usuario, nombre y apellido son obligatorios".
- **Estado:** PASA

### CP-08 - Tratar de inicializar apuesta extra sin proveer configuración
- **Propósito:** Revisar los handlers de error en la creación de eventos extras.
- **Datos Inyectados:** Envío del formulario en blanco.
- **Flujo:** Ingresar a Apuestas Extras -> Nueva Apuesta -> Guardar prematuramente.
- **Resultado Esperado:** Rechazo del payload con alerta orientativa.
- **Resultado Obtenido:** Notificación roja especificando "Error: Todos los campos son obligatorios".
- **Estado:** PASA

### CP-09 - Formular apuesta extra y constatar persistencia tras recarga
- **Propósito:** Validar tanto la creación como el almacenamiento local efectivo.
- **Datos Inyectados:** Pregunta: `Mejor jugador del torneo`, Formato: `JUGADOR`, Fecha: `15/07/2026`.
- **Flujo:** Rellenar formulario válido -> Guardar -> Apretar F5 / Cmd+R.
- **Resultado Esperado:** La apuesta surge en la interfaz y sobrevive al borrado de memoria volátil.
- **Resultado Obtenido:** Notificación de éxito confirmada. Tras el refresh del navegador, la apuesta siguió existiendo en la vista.
- **Estado:** PASA

### CP-10 - Enviar resolución a apuesta extra y visualizar confirmación
- **Propósito:** Comprobar que el usuario puede participar en las encuestas extras y ver su aporte.
- **Datos Inyectados:** Respuesta: `Uruguay`.
- **Flujo:** Click en "Responder" -> Tipear `Uruguay` -> Confirmar -> Inspeccionar UI.
- **Resultado Esperado:** Mensaje verde y renderizado de la respuesta en el componente de la apuesta.
- **Resultado Obtenido:** Aunque recibimos el mensaje "Respuesta registrada correctamente.", el texto aportado desaparece visualmente, dejando al usuario a ciegas sobre su participación real.
- **Estado:** FALLA (Asociado a Issue #12)

### CP-11 - Auditar coherencia lingüística en los estados de apuestas
- **Propósito:** Verificar que el texto presentado sea comprensible para una persona sin conocimientos de programación.
- **Datos Inyectados:** Listado de apuestas.
- **Flujo:** Analizar etiquetas en la vista de Apuestas.
- **Resultado Esperado:** Uso de vocabulario claro (ej. "En curso", "Vencida").
- **Resultado Obtenido:** Se expone la variable de código en inglés `OPEN`.
- **Estado:** FALLA (Asociado a Issue #11)

### CP-12 - Evaluar responsiveness en dimensiones móviles
- **Propósito:** Certificar que el diseño CSS soporta *viewport* de celular.
- **Datos Inyectados:** Resolución forzada a 400x644px.
- **Flujo:** Redimensionar ventana, recorrer Fixture, Posiciones y Apuestas comprobando el scroll lateral.
- **Resultado Esperado:** Adaptación a bloque vertical sin desborde horizontal (overflow-x).
- **Resultado Obtenido:** Las tarjetas fluyeron correctamente hacia abajo. La tabla redujo márgenes eficientemente y los modales se mostraron legibles. No hubo desborde perjudicial.
- **Estado:** PASA

### CP-13 - Simular ataque ingresando métricas de goles por debajo de cero
- **Propósito:** Asegurar la solidez matemática del motor de pronósticos ante inputs negativos.
- **Datos Inyectados:** Score `-1` a `-1`.
- **Flujo:** Abrir control de pronóstico e inyectar valores prohibidos.
- **Resultado Esperado:** Intercepción del guardado y advertencia numérica.
- **Resultado Obtenido:** *No se pudo probar: todos los partidos precargados están cerrados y el sistema no permite agregar nuevos.*
- **Estado:** NO EJECUTADO

---

## 4. Cuadro Analítico

| Métrica | Valor |
| --- | --- |
| Casos Planeados | 13 |
| Ejecutados Efectivamente | 11 |
| Nivel de Éxito | 9 |
| Desvíos (Bugs) | 2 |
| Casos Obstruidos | 2 |

---

## 5. Resumen de Desvíos

| Identificador | Descripción del Comportamiento | Impacto | Reporte |
| --- | --- | --- | --- |
| CP-10 | A pesar de registrar exitosamente el formulario, el usuario se queda sin evidencia visual en pantalla sobre la opción que eligió. | UX / Visibilidad (Medio) | #12 |
| CP-11 | Fuga de lenguaje técnico hacia la capa de presentación (etiqueta `OPEN` en lugar de una traducción semántica). | UX / Lenguaje (Bajo) | #11 |

---

## 6. Dictamen Final

La estructura funcional pautada para esta entrega mínima se encuentra sólidamente establecida. El sistema resuelve sin fisuras el despliegue del fixture, el control estricto de las fechas límite, la lógica de ordenamiento del ranking y la preservación de datos en memoria local ante modificaciones de perfiles y apuestas nuevas. 

Como nota metodológica, los escenarios enfocados en el ingreso de datos a nuevos pronósticos (CP-02 y CP-13) debieron ser marginados debido a la caducidad global del dataset empleado; el sistema bloqueó todas las ediciones y no proporcionó vías administrativas para la creación de eventos futuros. 

Los problemas reales descubiertos orbitan exclusivamente alrededor de la experiencia de uso (UX) en el apartado de Apuestas Extras, caracterizándose por decisiones lingüísticas endebles y una falta crítica de *feedback loop* tras la participación del usuario en los pronósticos adicionales.
