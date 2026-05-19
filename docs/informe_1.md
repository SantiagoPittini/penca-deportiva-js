# Informe Académico 1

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
### Comandos Git utilizados y justificación
 
| Comando | Uso en el proyecto | Justificación |
|---|---|---|
| `git clone` | Clonar el repositorio al comenzar | Cada integrante partió de la misma base remota garantizando sincronía desde el inicio |
| `git checkout -b feature/<nombre>` | Crear rama de feature desde `dev` | Aísla el desarrollo de cada funcionalidad sin afectar la rama de integración |
| `git add -p` | Staging selectivo de cambios | Permite hacer commits por partes y significativos en lugar de commitear todo junto |
| `git commit -m "<tipo>: <desc>"` | Registro de cambios con Conventional Commits | Historial que permite entender la evolución del proyecto |
| `git push origin feature/<nombre>` | Publicar rama en GitHub | Habilita la apertura del Pull Request para revisión del otro integrante |
| `git pull origin dev` | Actualizar rama local con cambios integrados | Mantiene las feature branches sincronizadas y reduce conflictos al hacer el merge final |
| `git tag v---` | Etiquetar versiones del proyecto | Permite identificar el estado del código en cada checkpoint sin depender de los mensajes de commit |

### Evidencia de la estructura
><img width="2630" height="1434" alt="image" src="https://github.com/user-attachments/assets/fc20c531-dc0d-4855-a14c-b0a2fcc978d1" />
><img width="1335" height="748" alt="Screenshot 2026-05-19 at 19 40 56" src="https://github.com/user-attachments/assets/93a1e1ce-350d-4858-aab0-cd46c3234b01" />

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

### Encuesta a usuarios

Se realizó una encuesta estructurada a 4 perfiles de usuarios con distintos niveles de familiaridad con el fútbol y las pencas, con el objetivo de validar las decisiones de diseño e identificar las funcionalidades prioritarias desde la perspectiva del usuario final.

**Perfiles encuestados:**

| Perfil | Género / Edad | Descripción |
|---|---|---|
| Persona 1 | M, 33 | Fanático del fútbol, participó en pencas con amigos informalmente |
| Persona 2 | M, 24 | Participó en pencas como usuario y colaboró en el desarrollo de una penca marca blanca |
| Persona 3 | F, 28 | Sin interés particular en el fútbol, pero abierta a participar con compañeras de trabajo |
| Persona 4 | M, 20 | Sigue los partidos de la selección; le interesa tener una actividad con amigos de la facultad |

**Resultados de la encuesta:**

**1. ¿Alguna vez participaste en una penca?**

- **Persona 1:** Sí, varias veces. Siempre en papel o WhatsApp, nunca con una app dedicada.
- **Persona 2:** Sí, como usuario y también participó en el desarrollo de una penca marca blanca para un cliente.
- **Persona 3:** No. No miro mucho fútbol pero se sumaría si sus compañeras de trabajo organizan una.
- **Persona 4:** No, aunque mira los partidos de la selección. Estaría dispuesto a probar si la gente de la facultad arma una.

**2. ¿Qué funcionalidad usarías más si contaras con una app?**

- **Persona 1:** Ver el ranking y comparar sus predicciones con las de los demás. Quiere cargar pronósticos rápido, sin pasos innecesarios.
- **Persona 2:** El panel de administración para crear competencias, agregar partidos y confirmar resultados sin depender de nadie.
- **Persona 3:** Ver el ranking. Que cargar pronósticos sea simple.
- **Persona 4:** Cargar el pronóstico de los partidos de la selección y ver cómo quedó respecto al grupo de la facultad.

**3. ¿Con qué grupo de gente te gustaría compartir la penca?**

- **Persona 1:** Con amigos de toda la vida, a través de un grupo de WhatsApp.
- **Persona 2:** Con el equipo de trabajo o con clientes, dependiendo del contexto.
- **Persona 3:** Con compañeras del trabajo, como excusa para tener algo en común fuera del ámbito laboral.
- **Persona 4:** Con el grupo de la facultad, para tener algo más organizado que un chat de WhatsApp.

**4. ¿Qué información te interesa como primer pantallazo al abrir la app?**

- **Persona 1:** Los próximos partidos y si ya cargó sus pronósticos, para que no se le pase el cierre.
- **Persona 2:** Un resumen del estado de la competencia: partidos pendientes, participantes y resultados por confirmar.
- **Persona 3:** Su posición en el ranking. Si está arriba, motivación; si está abajo, incentivo para cargar los próximos pronósticos.
- **Persona 4:** El ranking del grupo y los resultados de los últimos partidos, sin tener que buscar mucho.

**5. ¿Te gustaría recibir notificaciones de goles y resultados?**

- **Persona 1:** Sí, pero configurables. Solo lo importante: resultado final y posición actualizada.
- **Persona 2:** Como admin, notificaciones de resultados pendientes de carga. Como usuario, con el resultado final alcanza.
- **Persona 3:** Solo el resultado final y si subió o bajó en el ranking. No le interesa saber los goles en tiempo real.
- **Persona 4:** Sí, pero solo para los partidos de Uruguay o los que apostó. Algo puntual, no spam.

**6. ¿Preferirías algo práctico y funcional, o algo más estilo red social con noticias relevantes?**

- **Persona 1:** Práctico y funcional. Entrar, cargar el pronóstico, ver el ranking y listo.
- **Persona 2:** Definitivamente práctico. Una app sobrecargada espanta usuarios. Lo social puede venir en una segunda iteración si hay demanda.
- **Persona 3:** Práctico, pero que se vea lindo y sea fácil de entender.
- **Persona 4:** Práctico. Para noticias de fútbol ya tiene otras apps. Solo quiere hacer la penca con los compañeros.

**Conclusiones de la encuesta:**
- Los 4 perfiles priorizan la practicidad y la simplicidad por sobre las funcionalidades sociales o informativas.
- El ranking es la información más demandada como pantalla principal.
- Los usuarios casuales (Persona 3, Persona 4) son los más sensibles a la fricción: si la app es confusa o fea, no la usan.
- La separación entre el rol de administrador y el de participante es necesaria y esperada.
- Las notificaciones son valoradas, pero solo si son acotadas y relevantes para cada usuario.

### Ingeniería reversa

Se analizaron dos aplicaciones existentes: la penca de Supermatch y [ScoreCast](https://scorecast.uy/), una penca marca blanca desarrollada por [Solcre](https://www.solcre.com/).

**Supermatch**

 Tiene una modalidad de apuesta donde el usuario paga $400 por participación para poder pronosticar resultados durante un campeonato completo. Esto cambia bastante el flujo en comparación con una penca informal entre amigos, pero resulta util el ver como diferentes empresas resuelven el problema y gestionan posibles ganacias a futuro, en caso de querer escalar el proyecto.

Lo que nos parece relevante del flujo:

- Requiere registro y saldo en cuenta, con medios de acreditación como tarjetas de crédito, pines y transferencias bancarias. Si bien el apartado de saldo y pagos no es relevante para nosotros, el registro si.
- Cuenta con grupos de amigos, pero para que un grupo quede activo debe tener un mínimo de 10 participantes. Este requisito va en contra de nuestra propuesta, estamos apuntando para grupos de amigos, no siempre vamos a llegar a ese minimo. Sin embargo puede que este bueno considerarlo a futuro como posibilidad de crecimiento
- El sistema de puntuación diferencia entre acertar el ganador (1 punto), la diferencia de goles (1 punto adicional) y el resultado exacto (3 puntos adicionales). Esta sistema nos parece una buena incorporación para la penca, hace que los resultados no sean tan monotonos y que exista la posibilidad de "remontar" en la tabla, haciendo que la gente que va perdiendo no abandone la penca por completo.
- Notifica por mail los resultados no pronosticados antes del cierre. Es una buena notificacion para tener, de esta forma evitamos que a nuestros participantes "se les pase el cierre".

**ScoreCast (Solcre)**

Al tratarse de una plataforma desarrollada por un conocido del equipo, fue posible obtener información más detallada sobre su funcionamiento.

ScoreCast es una plataforma orientada principalmente al segmento B2B: permite crear pencas corporativas personalizadas para empresas que buscan generar engagement con clientes y colaboradores durante torneos. Su foco comercial es distinto al de una penca informal, por lo que marca una diferencia de contexto importante.

Funcionalidades nuevas:

- La plataforma permite adaptar la dinámica a requerimientos específicos de cada organización. Un caso concreto: uno de sus clientes solicitó que los pronósticos pudieran completarse aleatoriamente con un solo clic, lo que aumentó la participación entre públicos menos futboleros, ideal para mantener un engagement alto y minimizar el tiempo de armado de pronosticos para aquellos que no les interesa tanto el mundial en si pero quieren una actividad entre amigos.
- Algunas empresas integraron la penca con programas de fidelidad y otras habilitaron el acceso mediante cuentas corporativas. Estas integraciones están fuera del alcance del proyecto, pero evidencian que el acceso sin fricción es un patrón de diseño consolidado que reduce el abandono en el onboarding.
- Permite incorporar competencias grupales además de individuales y modificar la dinámica de puntuación. Esta bueno para poder acotar los resultados entre amigos mas cercanos y motivar a los usuarios, aunque ya no compitan por el top 1, sirve como motivador saber que le voy ganando a x amigo.

**Observaciones compartidas**

- Ambas plataformas se centran en mostrar informacion sobre el posicionamiento de sus usuarios. Siendo la primera pantalla al acceder, la tabla de posiciones 
- Ambas plataformas se utilizan de forma intuitiva desde movil, esto resulta más comodo para sus usuarios.

**Conclusiones del análisis comparativo**

| Aspecto | Supermatch | ScoreCast | Nuestra app |
|---|---|---|---|
| Registro obligatorio | Sí, con pago | Sí, cuenta corporativa | Sí, pero simplificado |
| Tamaño mínimo de grupo | 10 participantes | Sin restricción (B2B) | Sin restricción |
| Orientación | Apuestas reguladas | Empresas / marketing | Grupos informales |
| Recordatorio de cierre | Vía email | No relevado | Como notificacion usando service-workers |
| Participación casual | No contemplada | Autocompletado aleatorio | Autocompletado aleatorio |

La ingeniería reversa, cruzada con los resultados de la encuesta, refuerza tres decisiones de diseño:

1. **Reducir el onboarding al mínimo posible.** Ambas plataformas requieren registro completo.
2. **No imponer mínimos de participantes.** El requisito de 10 personas de Supermatch excluye grupos pequeños como podemos tener en la consigna.
3. **Evaluar un mecanismo de pronóstico rápido o aleatorio.** El autocompletado de ScoreCast demostró ser efectivo para incluir a usuarios sin interés en el fútbol, util para poder abarcar un mayor grupo de gente y hacer más interesante las pencas
4. **Realizar una interfaz simple y mobile-first.** Scorecast esta pensada para usarse desde el celular, la mayoria de los usuarios pueden aprovechar las comodidades que presenta una app movil, como las notificaciones
5. **Tabla de posiciones como pantalla principal.** Acorde a las ambas aplicaciones, la tabla es la pantalla mas importante para el usuario. Es importante que pueda ver su posicion de forma rapida y simple

---

## Especificación de Requerimientos
 
### Requerimientos Funcionales
 
La priorización sigue el modelo **MoSCoW**: **Must have** (imprescindible para el MVP), **Should have** (importante pero no bloqueante), **Could have** (deseable si hay tiempo), **Won't have** (fuera del alcance de esta iteración).
 
| ID | Descripción | MoSCoW |
|---|---|---|
| RF01 | El sistema debe contar con una pantalla de registro y login para identificar a los usuarios y sus roles | Must |
| RF02 | El sistema debe mostrar el fixture del campeonato organizado por fases y fechas | Must |
| RF03 | El sistema debe permitir ingresar un pronóstico (marcador) para cada partido antes de que comience | Must |
| RF04 | El sistema debe calcular los puntos de cada participante según los resultados reales | Must |
| RF05 | El sistema debe mostrar una tabla de posiciones con el ranking actualizado | Must |
| RF06 | El sistema debe indicar el estado de cada partido: próximo, en curso o finalizado | Must |
| RF07 | El sistema debe permitir al organizador registrar los resultados reales de los partidos | Must |
| RF08 | El sistema no debe permitir modificar un pronóstico una vez que el partido comenzó | Must |
| RF09 | El sistema debe mostrar el detalle de los pronósticos de un participante comparados con el resultado real | Should |
| RF10 | El sistema debe notificar al usuario previo al cierre de pronósticos | Could |
| RF11 | El sistema debe notificar los goles realizados al ser actualizados por el admin | Could |
 
**Justificación de prioridades:**
- Los RF01–RF08 son **Must** porque sin ellos la penca no funciona: no hay forma de participar, puntuar ni administrar resultados.
- RF09 es **Should** porque mejora significativamente la experiencia post-partido pero no bloquea el flujo principal.
- RF10 y RF11 son **Could** porque agregan valor pero dependen de tecnología adicional (service workers) y la encuesta mostró que las notificaciones no son un requisito de entrada para ningún perfil.
### Requerimientos No Funcionales
 
| ID | Descripción | Categoría | MoSCoW |
|---|---|---|---|
| RNF01 | La interfaz debe ser responsiva y funcionar en dispositivos móviles y desktop | Usabilidad | Must |
| RNF02 | El sistema debe cumplir con el estándar de accesibilidad WCAG 2.1 nivel AA | Accesibilidad | Must |
| RNF03 | El registro debe minimizar la fricción al máximo, solicitando solo email y contraseña | Usabilidad | Must |
| RNF04 | La interfaz debe estar construida con Bootstrap 5 | Tecnología | Must |
| RNF05 | El código debe pasar el análisis estático de ESLint sin errores | Calidad | Should |
| RNF06 | El código debe pasar el análisis de WAVE - Web Accessibility Evaluation Tool con nivel A como mínimo | Calidad | Should |
 
---
## User Stories

- Como **participante**, quiero ver el fixture del campeonato para saber qué partidos hay y cuándo se juegan.
- Como **participante**, quiero ingresar mi pronóstico para un partido antes de que comience para poder competir con mis amigos.
- Como **participante**, quiero ver la tabla de posiciones actualizada para saber en qué lugar estoy en la penca.
- Como **participante**, quiero ver mis pronósticos comparados con los resultados reales para saber dónde gané o perdí puntos.
- Como **organizador**, quiero registrar el resultado real de un partido para que el sistema actualice los puntajes automáticamente.
- Como **participante con daltonismo**, quiero que la interfaz no dependa únicamente del color para transmitir información para poder distinguir el estado de los partidos y mi posición en el ranking sin cometer errores.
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

+ ### UC 5: Visualizar información sin dependencia de color
+ 
+ | | |
+ |---|---|
+ | **UC05** | **Visualizar información sin dependencia de color** |
+ | **Descripción** | Un participante con daltonismo accede a la aplicación y puede interpretar correctamente el estado de los partidos, su posición en el ranking y el resultado de sus pronósticos sin depender del color como único indicador visual. |
+ | **Actores** | Participante |
+ | **Precondiciones** | Ninguna |
+ | **Postcondiciones** | El participante comprende el estado de cada elemento de la interfaz sin ambigüedad |
+ | **Importancia** | Alta |
+ | **Urgencia** | Inmediatamente |
+ 
+ **Secuencia Normal**
+ 
+ | # | Acción (actor) | Reacción (sistema) |
+ |---|---|---|
+ | 1 | El participante abre la pantalla de predicciones | El sistema muestra el estado de cada partido con una etiqueta de texto ("ABIERTO" / "CERRADO") además de cualquier indicador visual de color |
+ | 2 | El participante consulta la tabla de posiciones | El sistema muestra su posición destacada con un indicador textual ("Tú") además del resaltado visual |
+ | 3 | El participante revisa sus pronósticos comparados con el resultado real | El sistema diferencia aciertos y errores mediante íconos o texto ("✓" / "✗") además del color |
+ 
+ **Excepciones**
+ 
+ | # | Reacción (sistema) |
+ |---|---|
+ | 1 | Si el sistema detecta que un elemento solo comunica su estado mediante color (sin texto ni ícono alternativo), ese elemento no cumple con RNF02 y debe ser corregido antes del release |

---

## MODELO ENTIDAD-RELACION

<img width="745" height="432" alt="FIS MER" src="https://github.com/user-attachments/assets/ff34950d-0532-4227-be53-4a3e94839201" />


Diseñamos un Modelo Entidad-Relación (MER) fundamentado en las conclusiones de la fase de investigación. Este modelo nos permitió traducir los requerimientos del proyecto en una primera propuesta arquitectónica, definiendo de manera clara cómo se estructurarán y vincularán los datos clave dentro de la aplicación.

### Restricciones No Estructurales

    - dominio(Partido.Estado) = {´Pendiente´,´En Curso´,´Finalizado´}
    - dominio(Participante.Rol) = {´Usuario base´,´Administrador´}
    - En la entidad Partido, el Equipo 1 y el Equipo 2 debe de ser equipos distintos
    - Los atributos goles 1 y goles 2 del resultado de un partidno no pueden ser negativos
    - Un participante solo puede pronosticar un partido si su estado es ´Pendiente´
    - Un participante solo puede crear un tornado y registrar resultado a un partido si su rol es ´Administrador´
    - La cantidad de partidos en Campeonato debe ser mayor a 0.
    - La fecha del partido que se registra debe de ser posterior a la fecha del momento en el que se esta registrando el partido.


### R.N.

| **Participante ( <u>Correo</u>, Nombre, Rol )** |
|----------------------|
| Primary Key (PK): Correo |

| **Campeonato ( <u>Id</u>, Nombre, Cantidad_de_Partidos )** |
|----------------------|
| Primary Key (PK): Id |

| **Partido ( <u>Id</u>, equipo_1, equipo_2, fecha, estado, id_Campeonato, Correo, goles1, goles2 )** |
|----------------------|
| Primary Key (PK): Id |
| Foreign Key (FK): Correo -> Participante(Correo) |
| Foreign Key (FK): id_Campeonato -> Campeonato(Id) |

| **Pronostica ( <u>Correo, Id</u>, goles_1, goles_2, puntos)** |
|----------------------|
| Primary Key (PK): Correo, Id |
| Foreign Key (FK): Correo -> Participante(Correo) |
| Foreign Key (FK): Id -> Partido(Id) |

---

## Verificación y Validación
 
### Verificación
 
La verificación buscó confirmar que los requisitos especificados sean correctos, completos y consistentes entre sí, antes de avanzar al diseño y desarrollo.
 
**Revisión de requisitos entre pares**
 
Ambos integrantes revisaron de forma independiente la lista de RF y RNF, luego compararon observaciones. Esta técnica permite detectar ambigüedades, solapamientos o requisitos que asumen conocimiento implícito. Como resultado de este proceso se identificaron y corrigieron los siguientes casos:
 
- El RNF03 ("No se requiere login") entraba en contradicción con el RF01 ("El sistema debe contar con pantalla de registro y login"). Se resolvió aclarando que el login es necesario para distinguir roles (admin vs. participante), pero debe ser lo más liviano posible en términos de fricción.
- El RF08 ("no permitir modificar pronóstico una vez comenzado el partido") estaba implícito en la descripción del UC02 pero no figuraba como requisito explícito. Se incorporó formalmente a la tabla de RF.
**Checklist de trazabilidad RF → Use Case**
 
Se construyó una tabla de trazabilidad para verificar que cada requisito funcional tenga al menos un caso de uso que lo cubra:
 
| RF | Use Case que lo cubre |
|---|---|
| RF01 | UC01 (acceso a la app), UC02 (ingreso de pronóstico) |
| RF02 | UC01 – Ver Fixture |
| RF03 | UC02 – Ingresar Pronóstico |
| RF04 | UC03 – Ver Tabla de Posiciones |
| RF05 | UC01, UC02 – estado de partido visible en fixture y predicciones |
| RF06 | UC04 – Registrar Resultado Real |
| RF07 | UC02 – excepción 1 |
| RF08 | UC02 – excepción 1 y 2 |
| RF09 | UC03 – detalle de pronósticos vs. resultado |
| RF10 | No cubierto por UC actual – pendiente de UC de notificaciones |
| RF11 | No cubierto por UC actual – pendiente de UC de notificaciones |
 
Los RF10 y RF11 quedaron identificados como pendientes de modelar en un caso de uso específico de notificaciones en la siguiente iteración.
 
---
 
### Validación
 
La validación buscó confirmar que lo especificado responde a las necesidades reales de los usuarios, no solo a lo que el equipo asumió.
 
**Validación con encuesta estructurada**
 
Se realizó una encuesta a 4 perfiles de usuarios (detallada en la sección de Técnicas de Elicitación) que permitió validar o cuestionar las hipótesis iniciales del equipo:
 
| Hipótesis inicial | Resultado de la validación |
|---|---|
| Los usuarios quieren una app con noticias relacionadas con el mundial | **Refutada.** Los 4 perfiles prefirieron algo práctico y funcional. |
| El ranking es la pantalla más importante | **Confirmada.** Tres de los cuatro perfiles lo mencionaron espontáneamente. |
| Un login largo y con muchos datos genera fricción y puede hacer que usuarios casuales abandonen | **Confirmada.** Los perfiles menos futboleros (personas 3 y 4) lo señalaron como barrera. |
| Los usuarios necesitan notificaciones de goles en tiempo real | **Parcialmente refutada.** Solo quieren notificación del resultado final y del cierre de pronósticos. |
| La separación de roles admin/participante es necesaria | **Confirmada.** El perfil técnico (persona 2) la consideró indispensable; el resto la valoró porque simplifica la vista del participante. |
 
**Validación con prototipos (wireframes)**
 
Los wireframes fueron presentados informalmente a dos de los cuatro encuestados (personas 1 y 3) para recoger feedback antes de cerrar la especificación. Las observaciones obtenidas fueron:
 
- **Persona 1:** Consideró que el botón "Guardar" en cada partido de la pantalla de predicciones es claro y suficiente. Sugirió que el estado "CERRADO" sea visualmente más diferenciado (por ejemplo, con color gris o texto tachado) para que sea inmediato al ojo.
- **Persona 3:** Preguntó qué pasa si no sabe nada de fútbol y no quiere elegir un marcador. Esto reforzó la decisión de evaluar un mecanismo de autocompletado aleatorio, identificado previamente en el análisis de ScoreCast.
Ambas observaciones fueron incorporadas como mejoras a contemplar en la siguiente iteración del diseño.
 
---

## Descripción del Trabajo Individual
 
### Santiago Mechoso
 
| Fecha | Actividad | Horas |
|---|---|---|
| 19 de abril | Relevamiento inicial: análisis de apps existentes (Supermatch, ScoreCast), toma de notas y documentación de hallazgos de ingeniería reversa | 3 hs |
| 21 de abril | Preparación y realización de entrevistas a usuarios | 2 hs |
| 24 de abril | Redacción de la sección de Técnicas de Elicitación (entrevistas, encuesta, ingeniería reversa) | 2 hs |
| 26 de abril | Definición y redacción de Requisitos Funcionales y No Funcionales | 2 hs |
| 8 de mayo | Diseño de wireframes: pantalla de inicio, predicciones y tabla de posiciones | 3 hs |
| 9 de mayo | Redacción de User Stories | 1 hs |
| 10 de mayo | Revisión cruzada de RF/RNF con Santiago Pittini, resolución de contradicciones detectadas | 1.5 hs |
| 15 de mayo | Redacción de la sección de Verificación y Validación | 2 hs |
| **Total** | | **16.5 hs** |
 
### Santiago Pittini
 
| Fecha | Actividad | Horas |
|---|---|---|
| 19 de abril | Configuración del repositorio en GitHub: estructura de ramas, convención de commits, README inicial | 2 hs |
| 20 de abril | Diseño y aplicación de la encuesta a los 4 perfiles de usuario | 2 hs |
| 23 de abril | Procesamiento y análisis de resultados de la encuesta | 1.5 hs |
| 26 de abril | Redacción de Use Cases (UC01 a UC04) con secuencias normales y excepciones | 3 hs |
| 9 de mayo | Diseño de wireframes: panel de administración y popup de creación de partido | 2 hs |
| 11 de mayo | Redacción de la sección de Identificación de Interesados | 1 hs |
| 15 de mayo | Revisión cruzada de Use Cases con Santiago Mechoso | 1 hs |
| 16 de mayo | Armado y revisión final del informe | 2 hs |
| **Total** | | **14.5 hs** |
 
### Resumen por integrante
 
| Integrante | Horas totales | Tareas clave |
|---|---|---|
| Santiago Mechoso | 16.5 hs | Investigación, elicitación, RF/RNF, wireframes usuario, verificación y validación |
| Santiago Pittini | 14.5 hs | Repositorio, encuesta, Use Cases, wireframes admin, revisión final |
| **Total equipo** | **31 hs** | |
 
---
 
## Reflexión
 
### Dinámica de trabajo y comunicación
 
El equipo de dos personas trabajó de forma completamente remota, coordinándose principalmente a través de Discord. Se estableció un canal de texto para compartir avances y dudas puntuales, y se realizaron llamadas cortas al inicio de cada semana para distribuir tareas y al final para revisar lo producido antes de integrarlo.
 
La dinámica funcionó bien en términos generales: al ser solo dos integrantes, la comunicación fue directa y sin fricciones. No hubo necesidad de reuniones largas ni de herramientas de gestión complejas. El repositorio en GitHub actuó como punto de verdad compartido, y los Pull Requests hacia `dev` sirvieron como instancia de revisión informal antes de integrar cambios.
 
### Dificultades y desafíos
 
El principal desafío fue la coordinación del tiempo disponible: al tratarse de un proyecto universitario en paralelo con otras materias y compromisos, hubo momentos donde el avance fue desigual entre ambos integrantes. Esto generó algunas dependencias no planificadas, por ejemplo, que la redacción de los Use Cases dependía de tener los RF cerrados, lo que retrasó el inicio de esa tarea.
 
Otro desafío fue la definición de los límites del sistema. La encuesta y las entrevistas abrieron necesidades que estaban fuera del alcance inicial (notificaciones, autocompletado de pronósticos, subgrupos de amigos), y fue necesario tomar decisiones explícitas sobre qué quedaba para una iteración futura en lugar de intentar cubrirlo todo en esta etapa.
 
Finalmente, la redacción académica resultó más demandante de lo esperado. Trasladar decisiones de diseño que se tomaron de forma intuitiva a una justificación estructurada y trazable requirió varias revisiones.
 
### Qué funcionó bien
 
- La división de tareas fue clara desde el principio y cada integrante tuvo ownership sobre su área, lo que evitó duplicación de trabajo.
- Realizar la encuesta con perfiles variados (fanático, técnico, casual, ocasional) fue una decisión acertada: los contrastes entre respuestas enriquecieron el análisis y evitaron diseñar solo para el usuario más obvio (el fanático de fútbol).
- La ingeniería reversa sobre ScoreCast fue especialmente útil por el acceso directo a alguien involucrado en su desarrollo, lo que permitió obtener información de primera mano sobre decisiones de diseño y casos de uso reales.
- Usar Conventional Commits desde el inicio del proyecto ordenó el historial de cambios y facilitó entender qué se hizo en cada momento sin necesidad de leer el código.
### Qué no funcionó tan bien
 
- No se estableció una fecha límite interna antes de la entrega real, lo que llevó a que varias secciones del informe se escribieran en la última semana con más presión de la necesaria.
- La validación con wireframes fue informal y sobre pocos usuarios. Hubiera sido más valioso hacer una sesión estructurada con los 4 perfiles en lugar de mostrar los bocetos solo a dos de ellos.
- En algunos momentos se avanzó en redacción antes de tener los requisitos completamente cerrados, lo que generó retrabajo al detectar inconsistencias (como la contradicción entre RNF03 y RF01).
### Lecciones aprendidas
 
- Cerrar los requisitos antes de avanzar a los casos de uso no es burocracia: es lo que evita el retrabajo. En esta iteración lo aprendimos de forma práctica.
- Un equipo pequeño no necesita procesos pesados, pero sí necesita acuerdos mínimos: fechas internas, criterios de "listo" para cada entregable y una revisión cruzada antes de integrar.
- La investigación con usuarios reales, incluso informal, aporta más valor que asumir lo que el usuario quiere. Las respuestas de la persona 3 (sin interés en fútbol) cambiaron decisiones concretas de diseño que no hubieran surgido si solo hubiéramos entrevistado a fanáticos.

---

## Wireframes (BONUS)

* Pantalla de Inicio:
    
    Es la pantalla inicial de la aplicación. Presenta un proceso de acceso simplificado con un diseño limpio, enfocándose en los campos para ingresar el usuario y la contraseña. Cuenta con dos botones principales, claros y directos, para iniciar sesión en el sistema o registrar una cuenta nueva.
* <img width="390" height="884" alt="Pantalla de Inicio" src="https://github.com/user-attachments/assets/98947ae6-f476-4446-b28d-88f1c6cc2d98" />


* Tabla de Posiciones
    
    Esta vista le permite al usuario seguir su rendimiento en el torneo. Se encuentra separada en dos secciones principales: la parte superior despliega la tabla de posiciones general, resaltando la ubicación del usuario actual, mientras que la sección inferior funciona como un registro histórico con los resultados oficiales ya confirmados.
* <img width="392" height="919" alt="Tabla de Posiciones" src="https://github.com/user-attachments/assets/99aa6327-7388-4a7f-815e-acb17d7b9b36" />


* Pantalla de Predicciones

    Es la vista principal de interacción para el usuario. Aquí se listan los partidos disponibles con un indicador de estado claro (abierto o cerrado). Los usuarios ingresan sus pronósticos numéricos en las casillas correspondientes y confirman su jugada mediante el botón de guardado, asegurando una carga de datos rápida y sin fricciones.
* <img width="412" height="919" alt="Predicciones" src="https://github.com/user-attachments/assets/e128efd8-17d0-4b86-9f21-129865705202" />


* Menú de gestión de partidos

    Es el panel de control con acceso exclusivo para el administrador. Desde aquí se gestiona la actualización de los resultados oficiales. Los encuentros se organizan por grupos para facilitar la visualización, permitiendo al administrador cargar los goles y confirmar los resultados de forma eficiente para que impacten en el ranking general. En el mismo también se encuentra la opción de Agregar partido, botón que nos guiará a otro menú.
* <img width="390" height="885" alt="Gestión de partidos" src="https://github.com/user-attachments/assets/9fae53cd-0b6a-4b8c-b09c-d7d8a6238dca" />


* Menú de Crear partido
    
    Se trata de una ventana emergente diseñada para agilizar la configuración de nuevos encuentros. El formulario es directo y solicita únicamente la información esencial para el sistema: los equipos que se enfrentan y la fecha con la hora del partido, optimizando el tiempo de gestión del administrador.
* <img width="390" height="884" alt="Crear Partido" src="https://github.com/user-attachments/assets/d35298a1-3319-41dc-a2e2-7bedc0b1f3be" />


* Decisiones y comentarios sobre los Wireframes

    Decidimos que fuese simple, intuitiva y fundamentalmente que no estuviese saturada de información, mostrando así únicamente lo necesario para cumplir las funcionalidades del sistema. El futbol es un deporte extenso en publico y la idea es que cualquier usuario pueda entender donde esta parado y que acciones puede realizar independientemente de su familiaridad con la aplicación o la tecnología.
    
    Decidimos mantener un estilo minimalista que ayuda que el interfaz se vea limpia. El wireframe no representa el producto final pero sirve para dar claridad del funcionamiento ideal de la app. Los colores y estilos se incorporan durante la fase de diseño de la app.

    Nos pareció oportuno que el administrador pueda acceder al menú de creación de partidos mismamente en el menú de gestión de resultados para optimizar el acceso a las herramientas y evitar el tener que estar recorriendo distintas partes para acceder a herramientas del mismo carácter (ADMIN).

* Justificación de las decisiones de wireframe en base a la investigación

    Los resultados de la encuesta y las entrevistas respaldan directamente las decisiones tomadas en el diseño de los wireframes:

    - **Login simple (Pantalla de Inicio):** Los 4 perfiles encuestados coincidieron en preferir algo práctico y sin fricción. La pantalla de login presenta únicamente los campos esenciales (email y contraseña) y dos acciones claras (entrar o crear cuenta). Los perfiles más casuales, como las personas 3 y 4, son los más sensibles a la fricción inicial: si el onboarding resulta confuso, no regresan a la app.

    - **Mis Predicciones como pantalla principal:** Las Persona 1, 3 y 4 indicaron que al abrir la app quieren ver los próximos partidos y verificar si ya cargaron sus pronósticos. La pantalla de predicciones responde exactamente a esa necesidad: lista los partidos con su estado (abierto o cerrado) y el botón "Guardar" bien visible. El estado "cerrado / bloqueado" es fundamental para usuarios como el Persona 1, que mencionó la preocupación de que "se le pase el cierre".

    - **Posiciones con ranking y resultados oficiales:** Las Persona 3 y 4 señalaron el ranking como la información más importante al abrir la app. Ubicarlo en una tab separada pero siempre accesible desde la barra de navegación inferior garantiza que esté a un tap de distancia sin ocupar la pantalla principal. Los resultados oficiales debajo del ranking responden al pedido de la persona 4 de ver "cómo quedó sin tener que buscar mucho".

    - **Panel de Admin separado:** La Persona 2 fue el único que mencionó la necesidad de gestionar competencias y confirmar resultados desde la propia app. Separar el rol de administrador en su propia pestaña evita contaminar la experiencia del usuario casual. El popup de "Nuevo Partido" con solo tres campos (equipo local, equipo visitante, fecha y hora) responde a la necesidad de que el flujo de administración sea rápido y directo.

    - **Sin feed social ni noticias:** Los 4 perfiles eligieron la opción práctica y funcional sobre una experiencia tipo red social. Esta preferencia valida la arquitectura minimalista de los wireframes: tres tabs (Predicciones, Posiciones, Admin) y nada más. La ausencia de sección de noticias, comentarios o feed no es una omisión, sino una decisión fundamentada en los datos recogidos durante la investigación.
    
