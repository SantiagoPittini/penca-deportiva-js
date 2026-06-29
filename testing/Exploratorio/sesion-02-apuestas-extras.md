# Sesión Exploratoria 2: Interacción con Apuestas Adicionales

## Metadatos de Sesión

| Atributo | Dato Registrado |
| --- | --- |
| Identificador | STE-02 |
| Analista a cargo | Santiago Mechoso |
| Fecha de ejecución | 29/06/2026 |
| Duración Estimada | ~ 45 minutos |
| Modalidad | Exploración Dirigida Basada en Sesión |

---

## 1. Directiva Principal

Nos volcamos de lleno hacia el dominio de las **Apuestas Extras**. Nuestra misión fue confirmar que la plataforma fuera capaz de tolerar el alta de nuevas mecánicas de encuesta, recibir la respuesta del participante a las mismas, y comunicar cada uno de estos tránsitos de manera inconfundible.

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

---

## 3. Vectores de Ataque y Exploración

Durante el transcurso de esta revisión priorizamos:
- El formateo visual y legibilidad de los sondeos.
- El ciclo de vida de los formularios para originar nuevos eventos extra.
- La barrera defensiva del sistema contra entradas nulas o mutiladas.
- La retención de las modificaciones frente al clásico "F5" (persistencia).
- La calidad de respuesta visual y textual del sistema luego de un _commit_ de datos.

---

## 4. Dinámica de Trabajo y Observaciones

Iniciamos aterrizando sobre el panel de Apuestas Extras. A simple vista, el agrupamiento de los componentes modulares cumple con estructurar bien los atributos intrínsecos de cada desafío (pregunta subyacente, formato de contestación, margen de vigencia temporal).

Lanzamos una prueba de fuego sobre los controles de calidad del formulario creando una "Nueva Apuesta". Intencionalmente sometimos el input a una escasez de datos (presionando 'Guardar' con cajas de texto vacías). El sistema reaccionó a tiempo, rechazando la petición y alertando sobre la obligatoriedad del contenido, lo cual habla muy bien del blindaje de la plataforma.

Acto seguido procedimos con una inyección de datos legítima. El sistema absorbió la información, nos agasajó con una alerta verde ("Apuesta creada correctamente") y pintó el nuevo ítem en la colección. Ejecutamos múltiples refrescos agresivos sobre la vista para certificar que el guardado se estaba consolidando en la memoria base y no en una variable efímera. Todo funcionó a la perfección.

El declive de la sesión comenzó al auditar el flujo de participación. Decidimos contestar una de las apuestas activas. Al proveer la información requerida y validar, la plataforma escupió el característico mensaje confirmatorio ("Respuesta registrada correctamente."). Sin embargo, **nuestra intervención se tornó invisible**. A diferencia del Fixture (donde el pronóstico queda estampado para la posteridad), la tarjeta de la apuesta extra omitió mostrar nuestra respuesta actual, induciendo a la paranoia típica de "¿realmente se guardó?".

Sumado a esto, tropezamos con un *code smell* a nivel de presentación: todas las apuestas disponibles exponen la nomenclatura `OPEN`. Esto indica que los datos crudos del servidor están viajando hacia el cliente sin pasar por una capa de serialización amigable que traduzca el estado hacia la lengua del espectador (por ejemplo, "Activa").

---

## 5. Reporte de Hallazgos

| Issue de Referencia | Descripción del Problema | Gravedad Estimada |
| --- | --- | --- |
| #11 | Filtración del lenguaje técnico hacia la Interfaz: el usuario debe leer `OPEN` en vez de estados amigables. | Baja |
| #12 | Falla crítica de retroalimentación: se omite el renderizado de la respuesta ingresada por el usuario tras un guardado exitoso. | Media |

---

## 6. Reflexión Concluyente

A nivel esquelético, la sección de encuestas suplementarias responde admirablemente al mandato de un MVP. Es posible edificar apuestas a gusto y participar en ellas sintiéndose resguardado por validaciones tempranas que atajan errores de dedo.

Las asignaturas pendientes son netamente dependientes del pulido cosmético y empático del producto. Reajustar la variable de texto del estado por una semántica local y asegurar que, pase lo que pase, el usuario *vea* en pantalla lo que acaba de enviar a la base de datos, son mejoras de bajísimo esfuerzo de desarrollo pero de altísimo impacto sobre la percepción de solidez de la aplicación final.
