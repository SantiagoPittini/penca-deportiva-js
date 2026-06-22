function formatearFecha(fecha) {
  const date = new Date(fecha);
  const ahora = new Date();
  const esHoy = date.toDateString() === ahora.toDateString();
  const manana = new Date(ahora);
  manana.setDate(manana.getDate() + 1);
  const esManana = date.toDateString() === manana.toDateString();

  const hora = date.toLocaleTimeString("es-UY", {
    hour: "2-digit",
    minute: "2-digit",
  });

  if (esHoy) {
    return `Hoy • ${hora}`;
  }
  if (esManana) {
    return `Mañana • ${hora}`;
  }

  const dia = date.toLocaleDateString("es-UY", {
    weekday: "long",
    day: "numeric",
    month: "short",
  });
  return `${dia} • ${hora}`;
}

function escaparHtml(texto) {
  return String(texto)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function obtenerMarcadorYFooter(
  partido,
  pronostico,
  abierto,
  cerrado,
  escaparHtml,
) {
  if (cerrado && pronostico) {
    return {
      marcadorHtml: `
        <div class="partido-marcador partido-marcador--readonly"
             aria-label="Pronóstico registrado: ${pronostico.goles1} a ${pronostico.goles2}">
          <span class="marcador-valor">${pronostico.goles1}</span>
          <span class="marcador-separador" aria-hidden="true">—</span>
          <span class="marcador-valor">${pronostico.goles2}</span>
        </div>`,
      footerHtml: `<p class="partido-bloqueado" role="status">
          <i class="bi bi-lock-fill" aria-hidden="true"></i>
          Bloqueado.
        </p>`,
    };
  }
  if (!abierto) {
    return {
      marcadorHtml: `
        <div class="partido-marcador partido-marcador--readonly" aria-label="Partido cerrado">
          <span class="marcador-valor">—</span>
          <span class="marcador-separador" aria-hidden="true">—</span>
          <span class="marcador-valor">—</span>
        </div>`,
      footerHtml: `<p class="partido-bloqueado" role="status">
          <i class="bi bi-lock-fill" aria-hidden="true"></i>
          Bloqueado.
        </p>`,
    };
  }
  const val1 = pronostico ? pronostico.goles1 : "";
  const val2 = pronostico ? pronostico.goles2 : "";
  const guardadoMsg = pronostico
    ? `<p class="text-success text-center small mb-2 fw-semibold" role="status">
        <i class="bi bi-check-circle-fill" aria-hidden="true"></i>
        Pronóstico actual: ${pronostico.goles1} — ${pronostico.goles2}
      </p>`
    : "";
  return {
    marcadorHtml: `
      <div class="partido-marcador">
        <label for="inp-goles-local-${partido.id}" class="visually-hidden">
          Goles pronosticados para ${escaparHtml(partido.equipo1)}
        </label>
        <input type="number" class="form-control marcador-input"
          id="inp-goles-local-${partido.id}" min="0" max="99" inputmode="numeric"
          value="${val1}"
          aria-describedby="partido-${partido.id}-equipo-local" />
        <span class="marcador-separador" aria-hidden="true">—</span>
        <label for="inp-goles-visitante-${partido.id}" class="visually-hidden">
          Goles pronosticados para ${escaparHtml(partido.equipo2)}
        </label>
        <input type="number" class="form-control marcador-input"
          id="inp-goles-visitante-${partido.id}" min="0" max="99" inputmode="numeric"
          value="${val2}"
          aria-describedby="partido-${partido.id}-equipo-visitante" />
      </div>`,
    footerHtml: `
      ${guardadoMsg}
      <button type="button" class="btn btn-penca btn-penca-dark w-100 btn-guardar-pronostico"
        data-partido-id="${partido.id}">
        Guardar
      </button>`,
  };
}

function renderPartidoCard(partido, app, usuario, escaparHtml, formatearFecha) {
  const abierto = app.partidoEstaAbierto(partido);
  const pronostico = app.pronosticoList.buscarPorUsuarioYPartido(
    usuario,
    partido,
  );
  const cerrado = !abierto;
  const cardClass = cerrado
    ? "partido-card partido-card--cerrado"
    : "partido-card";
  const { marcadorHtml, footerHtml } = obtenerMarcadorYFooter(
    partido,
    pronostico,
    abierto,
    cerrado,
    escaparHtml,
  );
  const fechaStr = formatearFecha(partido.fecha);
  const iso = new Date(partido.fecha).toISOString();

  return `
    <article class="${cardClass}" role="listitem" data-partido-id="${partido.id}"
      ${cerrado ? 'aria-disabled="true"' : ""}>
      <div class="partido-card-header">
        <time class="partido-fecha" datetime="${iso}">${fechaStr}</time>
        <span class="estado-badge ${abierto ? "estado-badge--abierto" : "estado-badge--cerrado"}"
          aria-label="Estado del partido: ${abierto ? "abierto" : "cerrado"}">
          <span aria-hidden="true">${abierto ? "Abierto" : "Cerrado"}</span>
        </span>
      </div>
      <div class="partido-card-body">
        <div class="partido-equipo partido-equipo--local">
          <div class="equipo-logo" aria-hidden="true"><i class="bi bi-shield"></i></div>
          <span class="equipo-nombre" id="partido-${partido.id}-equipo-local">
            ${escaparHtml(partido.equipo1)}
          </span>
        </div>
        ${marcadorHtml}
        <div class="partido-equipo partido-equipo--visitante">
          <div class="equipo-logo" aria-hidden="true"><i class="bi bi-shield"></i></div>
          <span class="equipo-nombre" id="partido-${partido.id}-equipo-visitante">
            ${escaparHtml(partido.equipo2)}
          </span>
        </div>
      </div>
      <footer class="partido-card-footer">${footerHtml}</footer>
    </article>`;
}

export function renderPredicciones(app, usuario) {
  const contenedor = document.getElementById("partidos-list");
  const vacio = document.getElementById("empty-partidos");
  const partidos = [...app.partidoList.partidos].sort(
    (a, b) => new Date(a.fecha) - new Date(b.fecha),
  );

  if (partidos.length === 0) {
    contenedor.innerHTML = "";
    vacio.classList.remove("d-none");
    return;
  }

  vacio.classList.add("d-none");
  contenedor.innerHTML = partidos
    .map((partido) =>
      renderPartidoCard(partido, app, usuario, escaparHtml, formatearFecha),
    )
    .join("");
}

export function renderPosiciones(app, usuario) {
  const rankingBody = document.getElementById("ranking-body");
  const emptyRanking = document.getElementById("empty-ranking");
  const rankingTable = document.getElementById("ranking-table");
  const resultadosList = document.getElementById("resultados-oficiales");
  const emptyResultados = document.getElementById("empty-resultados");

  const hayFinalizados = app.hayPartidosFinalizados();
  const ranking = app.obtenerRanking();

  if (!hayFinalizados) {
    rankingTable.classList.add("d-none");
    emptyRanking.classList.remove("d-none");
  } else {
    rankingTable.classList.remove("d-none");
    emptyRanking.classList.add("d-none");
    rankingBody.innerHTML = ranking
      .map((u, index) => {
        const esActual = u.id === usuario.id;
        return `
          <tr${esActual ? ' class="ranking-row--current-user" aria-current="true"' : ""}>
            <td>${index + 1}</td>
            <td>${escaparHtml(u.nombre)}${esActual ? ' <span class="usuario-tu">(Tú)</span>' : ""}</td>
            <td class="text-end">${u.puntos}</td>
          </tr>`;
      })
      .join("");
  }

  const finalizados = app
    .obtenerPartidosFinalizados()
    .sort((a, b) => new Date(b.fecha) - new Date(a.fecha));

  if (finalizados.length === 0) {
    resultadosList.innerHTML = "";
    emptyResultados.classList.remove("d-none");
  } else {
    emptyResultados.classList.add("d-none");
    resultadosList.innerHTML = finalizados
      .map(
        (p) => `
        <li class="resultado-item">
          <span class="resultado-equipo">${escaparHtml(p.equipo1)}</span>
          <span class="resultado-marcador"
            aria-label="Resultado ${p.golesEquipo1} a ${p.golesEquipo2}">
            ${p.golesEquipo1} — ${p.golesEquipo2}
          </span>
          <span class="resultado-equipo text-end">${escaparHtml(p.equipo2)}</span>
        </li>`,
      )
      .join("");
  }
}

export function renderAdmin(app) {
  const contenedor = document.getElementById("admin-partidos-list");
  const partidos = [...app.partidoList.partidos].sort(
    (a, b) => new Date(a.fecha) - new Date(b.fecha),
  );

  contenedor.innerHTML = partidos
    .map((partido) => {
      const grupo = app.partidoGrupos.get(partido.id) || "General";
      const finalizado = partido.estado === "Finalizado";
      const g1 = finalizado ? partido.golesEquipo1 : "";
      const g2 = finalizado ? partido.golesEquipo2 : "";

      return `
        <article class="admin-partido-row" role="listitem" data-partido-id="${partido.id}">
          <div class="admin-partido-info">
            <span class="admin-grupo">${escaparHtml(grupo)}</span>
            <span class="admin-equipos">
              <strong>${escaparHtml(partido.equipo1)}</strong>
              <span class="admin-vs" aria-hidden="true">vs</span>
              <strong>${escaparHtml(partido.equipo2)}</strong>
            </span>
          </div>
          <div class="admin-marcador">
            <label for="admin-goles-local-${partido.id}" class="visually-hidden">
              Goles de ${escaparHtml(partido.equipo1)}
            </label>
            <input type="number" class="form-control marcador-input marcador-input--sm"
              id="admin-goles-local-${partido.id}" min="0" max="99" inputmode="numeric"
              value="${g1}" placeholder="—" ${finalizado ? "disabled" : ""} />
            <span class="marcador-separador" aria-hidden="true">—</span>
            <label for="admin-goles-visitante-${partido.id}" class="visually-hidden">
              Goles de ${escaparHtml(partido.equipo2)}
            </label>
            <input type="number" class="form-control marcador-input marcador-input--sm"
              id="admin-goles-visitante-${partido.id}" min="0" max="99" inputmode="numeric"
              value="${g2}" placeholder="—" ${finalizado ? "disabled" : ""} />
          </div>
          <button type="button" class="btn btn-penca btn-penca-outline btn-confirmar-resultado"
            data-partido-id="${partido.id}" ${finalizado ? "disabled" : ""}>
            ${finalizado ? "Confirmado" : "Confirmar"}
          </button>
        </article>`;
    })
    .join("");
}

export function renderApp(app, auth) {
  const usuario = app.getUsuarioActual();
  if (!usuario) {
    return;
  }

  app.actualizarEstadosPartidos();

  const titulo = document.getElementById("app-header-title");
  titulo &&
    (titulo.textContent = usuario.esAdmin() ? "Admin — Partidos" : "Penca App");

  const navAdmin = document.getElementById("nav-admin");
  navAdmin && navAdmin.classList.toggle("d-none", !auth.esAdmin(usuario));

  const userInfo = document.getElementById("dropdown-user-info");
  userInfo &&
    (userInfo.textContent = `Sesión activa: ${usuario.nombre} (${usuario.id})`);

  renderPredicciones(app, usuario);
  renderPosiciones(app, usuario);
  auth.esAdmin(usuario) && renderAdmin(app);
}
