# Sesión Exploratoria 1: Calendario, Predicciones y Ranking

## Metadatos de Sesión

| Atributo | Dato Registrado |
| --- | --- |
| Identificador | STE-01 |
| Analista a cargo | Santiago Mechoso |
| Fecha de ejecución | 29/06/2026 |
| Inicio temporal | 00:12 |
| Cierre temporal | 00:57 |
| Inversión total | 45 minutos |
| Modalidad | Exploración Dirigida Basada en Sesión |

---

## 1. Directiva Principal

El objetivo central consistió en recorrer las venas principales de la aplicación: someter a estrés la visualización del Fixture, auditar el bloqueo automático de eventos que ya finalizaron, intentar realizar intervenciones en eventos válidos (de haberlos) y certificar que el ecosistema refleje nítidamente la clasificación general del torneo. Todo el escrutinio se llevó a cabo respetando los confines de la Interfaz de Usuario.

---

## 2. Condiciones Materiales

| Atributo | Configuración |
| --- | --- |
| Sistema Operativo | MacOS 14.2.1 |
| Equipo Empleado | MacBook AIR |
| Navegador Web | Google Chrome |
| Aplicación Core | Penca 2026 |
| Host de Desarrollo | `http://localhost:1234` |
| Perfil Simulando | Santiago Mechoso (`xyz`) |
| Contexto Inicial | Batería de datos *mockeados* incluyendo fixtures y marcadores precargados. |

---

## 3. Vectores de Ataque y Exploración

Durante esta ventana de tiempo centramos nuestra atención en:
- Diagramación visual y jerarquía de datos en el Calendario.
- Legibilidad de resultados pasados.
- Confirmación de lecturas sobre los puntos asignados a pronósticos históricos.
- Comprobación visual de las barreras lógicas para eventos ya concluidos.
- Actualización dinámica de puntos en el Ranking y algoritmos de desempatar posiciones.

---

## 4. Dinámica de Trabajo y Observaciones

La jornada de revisión inició en el apartado principal (**Fixture**). Se revisó meticulosamente el *layout* de las tarjetas de partidos, evaluando la presencia de las banderas nacionales, los *timestamps* de los eventos y la información de la sede deportiva.

Al repasar eventos que ya habían expirado en el tiempo, comprobamos que el software acierta en presentar simultáneamente el *score* oficial junto al pronóstico que el usuario había arriesgado en el pasado, acompañando esto con la cifra de puntos obtenidos. Los mecanismos de bloqueo se activan satisfactoriamente, haciendo desaparecer cualquier elemento interactivo (botones o *inputs*) que pudiera tentar una edición fraudulenta.

No obstante, **el primer punto crítico detectado reside en la arquitectura de la información**: el ordenamiento de las tarjetas no responde a una jerarquía cronológica orientada al usuario. Ante un volumen moderado de partidos, el usuario se ve forzado a ejecutar un *scroll* masivo e indiscriminado simplemente para hallar un partido en el cual aún pueda jugar. Hemos clasificado esta fricción como un impedimento medio para la usabilidad general del producto.

**El segundo desperfecto** hallado obedece a un tema semántico y visual. Entre la amalgama de partidos inhabilitados, advertimos una grave inconsistencia: algunas tarjetas advierten claramente su clausura con una etiqueta "Cerrado", mientras que otras optan por el vacío absoluto, sin mediar palabra, a pesar de someterse a la misma regla de negocio. Esto genera un ruido mental indeseado.

Finalizada la inspección del calendario, nos dirigimos a la **Tabla de Posiciones**. Aquí el comportamiento fue estelar: la ordenación descendente funciona de manera impecable y los conflictos (usuarios con la misma cantidad de puntos) se resuelven asignando equitativamente el mismo número de puesto en la tabla, manteniendo el prestigio del cálculo intacto.

---

## 5. Reporte de Hallazgos

Procedimos a elevar la documentación técnica correspondiente en los tableros del proyecto.

| Issue de Referencia | Descripción del Problema | Gravedad Estimada |
| --- | --- | --- |
| #9 | Ordenamiento caótico en el Fixture que interrumpe seriamente el descubrimiento rápido de eventos vigentes. | Media |
| #10 | Dualidad confusa en los indicadores visuales para los encuentros que han caducado temporalmente. | Media |

---

## 6. Reflexión Concluyente

Podemos dictaminar que los engranajes primordiales del MVP operan con la madurez exigida. Navegar por la grilla, observar el historial de apuestas y cotejar la posición en la tabla son acciones que el sistema maneja con entereza y fiabilidad funcional.

Sin embargo, desde la lente de la Usabilidad (UX), la experiencia sufre de desprolijidades evitables. Modificar la consulta principal para inyectarle un `ORDER BY` temporal y unificar los componentes semánticos (para que todo partido cerrado se titule como tal) bastaría para catapultar drásticamente el nivel de calidad del producto entregado.
