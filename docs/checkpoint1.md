# Checkpoint 1 – Penca Fútbol

## SCM – Procedimiento de Versionado

### Repositorio

El repositorio se encuentra en GitHub con la siguiente estructura de ramas:

- `main` – versión estable del proyecto
- `dev` – rama de integración, se mergea a `main` via Pull Request
- `feature/<nombre>` – desarrollo de funcionalidades (se crean desde `dev`)

### Versionado semántico

Las versiones se etiquetan con tags siguiendo el estándar [Semantic Versioning](https://semver.org/lang/es/) `MAJOR.MINOR.PATCH`:

- `MAJOR` – cambios incompatibles con la versión anterior
- `MINOR` – nuevas funcionalidades compatibles hacia atrás
- `PATCH` – correcciones de errores

Ejemplo de tags del proyecto: `v0.1.0` (checkpoint 1), `v1.0.0` (entrega final).

### Commits

Se utiliza la convención [Conventional Commits](https://www.conventionalcommits.org/):

```
<tipo>: <descripción corta>
```

Tipos usados: `feat`, `fix`, `docs`, `test`, `chore`

Ejemplos:
- `feat: agregar vista de fixture por fase`
- `fix: corregir cálculo de puntos por resultado exacto`
- `docs: actualizar especificación de requerimientos`

---

## Identificación de Interesados

| Interesado | Descripción |
|---|---|
| **Organizador** | Crea la penca, carga el fixture y registra los resultados reales |
| **Participante** | Ingresa sus pronósticos y consulta la tabla de posiciones |
| **Espectador** | Solo consulta el fixture y la tabla, sin ingresar pronósticos |

---

## Técnicas de Elicitación

### Entrevistas

Se realizaron entrevistas a 4 personas que participan en pencas informales organizadas por WhatsApp y planillas de Excel.

**Objetivos:** entender cómo gestionan hoy sus pronósticos, qué información consultan más y qué les gustaría mejorar.

**Conclusiones:**
- El mayor problema es el seguimiento manual de resultados y puntajes
- Quieren ver el fixture completo y su posición en la tabla de un vistazo
- No quieren registrarse con usuario y contraseña
- Les interesan reglas especiales como puntaje doble para partidos de Uruguay y definiciones por penales

### Ingeniería reversa

Se analizaron dos aplicaciones existentes: la penca de Supermatch y [ScoreCast](https://scorecast.uy/), una penca marca blanca desarrollada por [Solcre](https://www.solcre.com/).

**Objetivos:** identificar funcionalidades estándar y detectar fricciones en el flujo de uso.

**Conclusiones:**
- Ambas requieren registro y login, lo que genera fricción
- La tabla de posiciones es la pantalla más consultada
- Una interfaz simple y mobile-first es la demanda principal

---

## Especificación de Requerimientos

### Requerimientos Funcionales

| ID | Descripción | Prioridad |
|---|---|---|
| RF01 | El sistema debe mostrar el fixture del campeonato organizado por fases y fechas | Alta |
| RF02 | El sistema debe permitir ingresar un pronóstico (marcador) para cada partido antes de que comience | Alta |
| RF03 | El sistema debe calcular los puntos de cada participante según los resultados reales | Alta |
| RF04 | El sistema debe mostrar una tabla de posiciones con el ranking actualizado | Alta |
| RF05 | El sistema debe indicar el estado de cada partido: próximo, en curso o finalizado | Media |
| RF06 | El sistema debe permitir al organizador registrar los resultados reales de los partidos | Alta |
| RF07 | El sistema no debe permitir modificar un pronóstico una vez que el partido comenzó | Alta |
| RF08 | El sistema debe mostrar el detalle de los pronósticos de un participante comparados con el resultado real | Media |

### Requerimientos No Funcionales

| ID | Descripción | Categoría |
|---|---|---|
| RNF01 | La interfaz debe ser responsiva y funcionar en dispositivos móviles y desktop | Usabilidad |
| RNF02 | El sistema debe cumplir con el estándar de accesibilidad WCAG 2.1 nivel AA | Accesibilidad |
| RNF03 | No se requiere login ni contraseña de ningún tipo | Usabilidad |
| RNF04 | La interfaz debe estar construida con Bootstrap 5 | Tecnología |
| RNF05 | El código debe pasar el análisis estático de ESLint sin errores | Calidad |

---

## User Stories

- Como **participante**, quiero ver el fixture del campeonato para saber qué partidos hay y cuándo se juegan.
- Como **participante**, quiero ingresar mi pronóstico para un partido antes de que comience para poder competir con mis amigos.
- Como **participante**, quiero ver la tabla de posiciones actualizada para saber en qué lugar estoy en la penca.
- Como **participante**, quiero ver mis pronósticos comparados con los resultados reales para saber dónde gané o perdí puntos.
- Como **organizador**, quiero registrar el resultado real de un partido para que el sistema actualice los puntajes automáticamente.

---

## Use Cases

### UC 1: Ver Fixture

| | |
|---|---|
| **UC01** | **Ver Fixture** |
| **Descripción** | El participante accede a la aplicación para consultar el fixture completo del campeonato y conocer los partidos, fechas y su estado actual. |
| **Actores** | Participante |
| **Precondiciones** | Ninguna |
| **Postcondiciones** | El participante visualiza todos los partidos del campeonato organizados por fase |
| **Importancia** | Vital |
| **Urgencia** | Inmediatamente |

**Secuencia Normal**

| # | Acción (actor) | Reacción (sistema) |
|---|---|---|
| 1 | El participante accede a la aplicación | El sistema muestra el fixture organizado por fases (grupos, octavos, cuartos, etc.) |
| 2 | El participante navega por las fases | El sistema muestra para cada partido: equipos, fecha, hora y estado (próximo / en curso / finalizado) |

**Excepciones**

| # | Reacción (sistema) |
|---|---|
| 1 | Si el campeonato aún no comenzó, el sistema muestra todos los partidos con estado "Próximo" |

---

### UC 2: Ingresar Pronóstico

| | |
|---|---|
| **UC02** | **Ingresar Pronóstico** |
| **Descripción** | El participante selecciona un partido próximo e ingresa su pronóstico de resultado (marcador) para competir en la penca. |
| **Actores** | Participante |
| **Precondiciones** | El partido seleccionado debe tener estado "Próximo" (no debe haber comenzado) |
| **Postcondiciones** | El pronóstico queda registrado y asociado al participante para ese partido |
| **Importancia** | Vital |
| **Urgencia** | Inmediatamente |

**Secuencia Normal**

| # | Acción (actor) | Reacción (sistema) |
|---|---|---|
| 1 | El participante selecciona un partido del fixture | El sistema muestra el formulario para ingresar el marcador pronosticado (goles local y visitante) |
| 2 | El participante ingresa el marcador y confirma | El sistema guarda el pronóstico y muestra una confirmación |

**Excepciones**

| # | Reacción (sistema) |
|---|---|
| 1 | Si el partido ya comenzó, el sistema no habilita el formulario y muestra el mensaje: "No se puede modificar el pronóstico de un partido en curso o finalizado." |
| 2 | Si el participante ya registró un pronóstico para ese partido, el sistema lo muestra como solo lectura sin permitir modificaciones |

---

### UC 3: Ver Tabla de Posiciones

| | |
|---|---|
| **UC03** | **Ver Tabla de Posiciones** |
| **Descripción** | El participante consulta la tabla de posiciones actualizada para conocer su ranking y el de los demás participantes en la penca. |
| **Actores** | Participante |
| **Precondiciones** | Debe existir al menos un partido con resultado registrado |
| **Postcondiciones** | El participante visualiza su posición actual en la penca |
| **Frecuencia** | Varias veces por jornada de partidos |
| **Importancia** | Vital |
| **Urgencia** | Inmediatamente |

**Secuencia Normal**

| # | Acción (actor) | Reacción (sistema) |
|---|---|---|
| 1 | El participante selecciona la opción "Tabla de posiciones" | El sistema muestra la lista de participantes ordenada por puntos de mayor a menor |
| 2 | — | Para cada participante el sistema muestra: posición, nombre y puntos totales |

**Excepciones**

| # | Reacción (sistema) |
|---|---|
| 1 | Si aún no hay resultados registrados, el sistema muestra el mensaje: "Aún no hay partidos finalizados." |

---

### UC 4: Registrar Resultado Real

| | |
|---|---|
| **UC04** | **Registrar Resultado Real** |
| **Descripción** | El organizador ingresa el resultado real de un partido finalizado para que el sistema actualice los puntajes de todos los participantes. |
| **Actores** | Organizador |
| **Precondiciones** | El partido debe haber comenzado o finalizado |
| **Postcondiciones** | El resultado queda registrado y los puntajes de todos los participantes se actualizan automáticamente |
| **Importancia** | Vital |
| **Urgencia** | Inmediatamente |

**Secuencia Normal**

| # | Acción (actor) | Reacción (sistema) |
|---|---|---|
| 1 | El organizador selecciona un partido del fixture | El sistema muestra el formulario para ingresar el resultado real (goles local y visitante) |
| 2 | El organizador ingresa el resultado y confirma | El sistema guarda el resultado y calcula los puntos de cada participante según las reglas de la penca |
| 3 | — | El sistema actualiza la tabla de posiciones y muestra una confirmación |

**Excepciones**

| # | Acción (actor) | Reacción (sistema) |
|---|---|---|
| 1 | El organizador ingresa un valor no numérico en alguno de los campos de goles | El sistema muestra un mensaje de error y solicita corregir el valor antes de confirmar |
