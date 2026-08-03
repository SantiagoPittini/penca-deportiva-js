import { PencaApp } from "./services/pencaApp.js";
import { AuthService } from "./services/auth.js";
import { renderApp } from "./ui/render.js";

const app = PencaApp.load();
const auth = new AuthService(app);

const viewLogin = document.getElementById("view-login");
const viewApp = document.getElementById("view-app");
const alertPlaceholder = document.getElementById("alerts");

const VIEWS = {
  predicciones: document.getElementById("view-predicciones"),
  posiciones: document.getElementById("view-posiciones"),
  admin: document.getElementById("view-admin"),
};

const NAV_ITEMS = {
  predicciones: document.getElementById("nav-predicciones"),
  posiciones: document.getElementById("nav-posiciones"),
  admin: document.getElementById("nav-admin"),
};

function showLoginView() {
  viewLogin.classList.remove("d-none");
  viewLogin.removeAttribute("hidden");
  viewApp.classList.add("d-none");
}

function showAppView() {
  viewLogin.classList.add("d-none");
  viewApp.classList.remove("d-none");
  renderApp(app, auth);
  navigateTo("predicciones");
}

function navigateTo(viewName) {
  Object.entries(VIEWS).forEach(([name, section]) => {
    const activo = name === viewName;
    section.classList.toggle("d-none", !activo);
    if (activo) {
      section.removeAttribute("hidden");
    } else {
      section.setAttribute("hidden", "");
    }
  });

  Object.entries(NAV_ITEMS).forEach(([name, btn]) => {
    const activo = name === viewName;
    btn.classList.toggle("bottom-nav-item--active", activo);
    btn.setAttribute("aria-selected", String(activo));
  });

  const titulos = {
    predicciones: "Penca App",
    posiciones: "Posiciones",
    admin: "Admin — Partidos",
  };
  const usuario = app.getUsuarioActual();
  document.getElementById("app-header-title").textContent =
    viewName === "admin" && usuario?.esAdmin()
      ? "Admin — Partidos"
      : titulos[viewName] || "Penca App";
}

function appendAlert(message, type = "success") {
  const wrapper = document.createElement("div");
  wrapper.innerHTML = [
    `<div class="alert alert-${type} alert-dismissible pe-4" role="alert">`,
    `   <div>${message}</div>`,
    '   <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Cerrar"></button>',
    "</div>",
  ].join("");
  alertPlaceholder.append(wrapper);
}

function showLoginError(message) {
  const container = document.getElementById("login-error");
  const msg = document.getElementById("login-error-msg");
  if (!message) {
    container.classList.add("d-none");
    msg.textContent = "";
    return;
  }
  container.classList.remove("d-none");
  msg.textContent = message;
}

function handleLogin() {
  const email = document.getElementById("inp-email").value;
  try {
    showLoginError("");
    auth.login(email);
    showAppView();
  } catch (error) {
    showLoginError(error.message);
  }
}

function handleRegister() {
  const email = document.getElementById("inp-email").value;
  try {
    showLoginError("");
    auth.register(email);
    showAppView();
    appendAlert("Cuenta creada. ¡Bienvenido a la penca!");
  } catch (error) {
    showLoginError(error.message);
  }
}

function handleGuardarPronostico(partidoId) {
  const usuario = app.getUsuarioActual();
  const goles1 = parseInt(
    document.getElementById(`inp-goles-local-${partidoId}`).value,
    10,
  );
  const goles2 = parseInt(
    document.getElementById(`inp-goles-visitante-${partidoId}`).value,
    10,
  );

  try {
    app.guardarPronostico(usuario, Number(partidoId), goles1, goles2);
    renderApp(app, auth);
    appendAlert("Pronóstico guardado correctamente.");
  } catch (error) {
    appendAlert(error.message, "danger");
  }
}

function handleConfirmarResultado(partidoId) {
  const goles1 = parseInt(
    document.getElementById(`admin-goles-local-${partidoId}`).value,
    10,
  );
  const goles2 = parseInt(
    document.getElementById(`admin-goles-visitante-${partidoId}`).value,
    10,
  );

  try {
    app.confirmarResultado(Number(partidoId), goles1, goles2);
    renderApp(app, auth);
    appendAlert("Resultado confirmado. Ranking actualizado.");
  } catch (error) {
    appendAlert(error.message, "danger");
  }
}

function handleAgregarPartido(e) {
  e.preventDefault();
  const equipoLocal = document.getElementById("inp-equipo-local").value;
  const equipoVisitante = document.getElementById("inp-equipo-visitante").value;
  const fechaHora = document.getElementById("inp-fecha-hora").value;
  const errorBox = document.getElementById("modal-partido-error");
  const errorMsg = document.getElementById("modal-partido-error-msg");

  try {
    app.agregarPartido(equipoLocal, equipoVisitante, fechaHora);
    errorBox.classList.add("d-none");
    document.getElementById("form-nuevo-partido").reset();

    const modalEl = document.getElementById("modal-nuevo-partido");
    window.bootstrap.Modal.getInstance(modalEl)?.hide();

    renderApp(app, auth);
    appendAlert("Partido agregado al fixture.");
  } catch (error) {
    errorBox.classList.remove("d-none");
    errorMsg.textContent = error.message;
  }
}

function bindEvents() {
  document.getElementById("btn-login").addEventListener("click", handleLogin);
  document
    .getElementById("btn-register")
    .addEventListener("click", handleRegister);

  document.getElementById("login-form").addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleLogin();
    }
  });

  Object.entries(NAV_ITEMS).forEach(([name, btn]) => {
    btn.addEventListener("click", () => navigateTo(name));
  });

  document
    .getElementById("partidos-list")
    .addEventListener("click", (event) => {
      const btn = event.target.closest(".btn-guardar-pronostico");
      if (btn) {
        handleGuardarPronostico(btn.dataset.partidoId);
      }
    });

  document
    .getElementById("admin-partidos-list")
    .addEventListener("click", (event) => {
      const btn = event.target.closest(".btn-confirmar-resultado");
      if (btn && !btn.disabled) {
        handleConfirmarResultado(btn.dataset.partidoId);
      }
    });

  document
    .getElementById("form-nuevo-partido")
    .addEventListener("submit", handleAgregarPartido);

  const handleLogout = () => {
    auth.logout();
    showLoginView();
    document.getElementById("inp-email").value = "";
    document.getElementById("inp-password").value = "";
  };

  document.getElementById("btn-logout").addEventListener("click", handleLogout);
  document
    .getElementById("dropdown-btn-logout")
    .addEventListener("click", handleLogout);
}

function init() {
  bindEvents();

  if (auth.restoreSession()) {
    showAppView();
  } else {
    showLoginView();
  }
}

init();
