# Evaluación Exploratoria - Proyecto Mechoso Santiago

## Propósito

El presente directorio agrupa la bitácora de las sesiones de testing exploratorio efectuadas sobre la plataforma **Penca 2026** (perteneciente a `proyecton4a-n4a-acosta`).

Nuestro abordaje en esta fase prioriza la observación fenomenológica del comportamiento de la interfaz, asumiendo la perspectiva de un usuario final, y absteniéndonos deliberadamente de inyectar o modificar lógica a nivel de código durante el proceso.

## Perímetro de Acción

Nos hemos propuesto transitar de manera analítica por las arterias funcionales del MVP:
- Consumo informativo del calendario de eventos.
- Robustez del bloqueo temporal para apuestas pasadas.
- Sincronización del ranking global basado en puntajes de acierto.
- Operatividad del módulo de apuestas extras (encuestas personalizadas).
- Tolerancia a la recarga mediante el uso de almacenamiento persistente (`localStorage`).
- Fluidez de las interacciones y claridad comunicacional del sistema.

## Marco Ambiental

| Componente | Especificación Técnica |
| --- | --- |
| Sistema Anfitrión | MacOS 14.2.1 |
| Dispositivo Físico | MacBook AIR |
| Intérprete Web | Google Chrome |
| Software Evaluado | Penca 2026 |
| Servidor de Pruebas | `http://localhost:1234` |
| Identidad Inyectada | Santiago Mechoso (`xyz`) |
| Modalidad de Análisis | Exploración Heurística / Caja Negra |
| Responsable de QA | Santiago Mechoso |

## Bitácora de Sesiones

| Identificador | Recurso Asociado | Foco de la Exploración |
| --- | --- | --- |
| STE-01 | `sesion-01-fixture-pronosticos-ranking.md` | Inspección profunda del manejo del Fixture, barreras temporales y el motor de puntajes. |
| STE-02 | `sesion-02-apuestas-extras.md` | Análisis conductual sobre el subsistema de Apuestas Extras y la calidad del feedback hacia el usuario. |

## Protocolo de Notificación de Defectos (Issues)

Consideraremos meritorio abrir un reporte formal siempre que nos enfrentemos a situaciones donde:
- Se infrinjan axiomas de la lógica de negocio.
- Un obstáculo imprevisto detenga un flujo crítico.
- El sistema falle en advertir al usuario sobre el éxito o fracaso de su última acción.
- El léxico expuesto en pantalla resulte excesivamente técnico o desconcertante.
- Cualquier fricción visual perjudique severamente la accesibilidad.
