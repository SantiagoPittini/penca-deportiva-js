# Planificación del Testing Funcional

Este documento detalla la estrategia y los casos de prueba funcionales elaborados para validar la aplicación **Penca 2026** (perteneciente al proyecto `proyecton4a-n4a-acosta`).

La estructura del plan toma como base los requerimientos oficiales del curso y las características presentes en la versión final de la aplicación al momento del *code freeze*.

---

## 1. Definición del Entorno

| Parámetro | Valor de Configuración |
| --- | --- |
| Aplicación Objetivo | Penca 2026 |
| Repositorio | proyecton4a-n4a-acosta |
| Modalidad | Pruebas funcionales de caja negra |
| Sistema Operativo | MacOS 14.2.1 |
| Navegador Web | Google Chrome |
| Equipo Físico | MacBook AIR |
| Acceso Local | `http://localhost:1234` |
| Analista QA | Santiago Mechoso |
| Fecha de Análisis | 29/06/2026 |

---

## 2. Estrategia de Validación

Para el testing funcional nos concentramos en garantizar el correcto flujo de las mecánicas centrales que aportan valor a la aplicación:

- Carga y visualización general de los encuentros deportivos (Fixture).
- Control de fechas y bloqueos para el ingreso de pronósticos.
- Renderizado de marcadores finales y puntos adquiridos.
- Motor de cálculo para el ranking de participantes.
- Interfaz de configuración del perfil de usuario.
- Interacción completa con las "Apuestas Extras".
- Retroalimentación (feedback) del sistema tras las interacciones.

Se excluyeron deliberadamente las pruebas exhaustivas sobre los flujos de autenticación y carga administrativa, obedeciendo a la directiva de operar mediante datos precargados para la simulación del entorno.

---

## 3. Metodologías Aplicadas

### 3.1 Partición de Equivalencias

Definimos clases válidas e inválidas para los componentes de ingreso de datos:

| Componente | Dominio Válido | Dominio Inválido |
| --- | --- | --- |
| Formulario de Pronóstico | Goles numéricos (≥ 0) en fechas habilitadas | Strings, inputs vacíos o números negativos |
| Actualización de Perfil | Campos de texto completos y bien formados | Omisión de datos marcados como obligatorios |
| Nueva Apuesta Extra | Información descriptiva y fechas consistentes | Ausencia de nombre de la apuesta o límite temporal |
| Responder Apuesta | Texto descriptivo ingresado dentro de fecha límite | Envío del formulario sin contenido |

### 3.2 Análisis de Valores Límite

A los efectos de testear la validación de goles en el Fixture, se contemplan los umbrales cercanos al cero lógico:

| Atributo Evaluado | Entradas Frontera |
| --- | --- |
| Marcador Local | -1, 0, 1 |
| Marcador Visitante | -1, 0, 1 |

Puesto que es físicamente imposible anotar goles negativos, la aplicación debe rechazar categóricamente cualquier intento de enviar un `-1`.

---

## 4. Matriz de Casos de Prueba

| Código | Objetivo | Técnica | Enfoque |
| --- | --- | --- | --- |
| CP-01 | Verificar carga integral de datos en el Fixture | Flujo Core | Positivo |
| CP-02 | Ingresar predicción numérica en partido habilitado | Partición Eq. | Positivo |
| CP-03 | Validar bloqueo de edición tras inicio de partido | Alternativo | Negativo |
| CP-04 | Auditar ordenamiento y gestión de empates en el Ranking | Flujo Core | Positivo |
| CP-05 | Confirmar lectura de datos personales en vista Perfil | Flujo Core | Positivo |
| CP-06 | Sobrescribir información del perfil exitosamente | Partición Eq. | Positivo |
| CP-07 | Corroborar bloqueo al limpiar datos obligatorios del perfil | Partición Eq. | Negativo |
| CP-08 | Tratar de inicializar apuesta extra sin proveer configuración | Partición Eq. | Negativo |
| CP-09 | Formular apuesta extra y constatar persistencia tras recarga | Flujo Core | Positivo |
| CP-10 | Enviar resolución a apuesta extra y visualizar confirmación | Flujo Core | Positivo |
| CP-11 | Auditar coherencia lingüística en los estados de apuestas | Verificación UI | Negativo |
| CP-12 | Evaluar *responsiveness* en dimensiones móviles | Verificación UI | Positivo |
| CP-13 | Simular ataque ingresando métricas de goles por debajo de cero | Valores Límite | Negativo |

---

## 5. Estados de Resolución

| Código de Estado | Definición |
| --- | --- |
| **PASA** | El comportamiento del sistema es el definido por el requerimiento. |
| **FALLA** | Existe una discrepancia verificable entre lo obtenido y lo esperado. |
| **NO EJECUTADO** | Barreras de contexto o falta de precondiciones impiden correr la prueba. |

---

## 6. Consideraciones Finales

Este plan fue estructurado para interceptar potenciales defectos en los flujos más transitados por el usuario final, asegurando que las reglas del negocio (puntuaciones, restricciones de tiempo, inputs) se mantengan sólidas.

Los casos CP-02 y CP-13, que involucran directamente la interacción transaccional con nuevos pronósticos, se contemplaron en la matriz para abarcar el flujo completo, aunque su ejecución práctica queda atada a la existencia de eventos deportivos abiertos en el dataset precargado.
