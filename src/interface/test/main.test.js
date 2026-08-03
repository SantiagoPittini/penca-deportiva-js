/**
 * @jest-environment jsdom
 */

import {
  expect,
  test,
  describe,
  beforeEach,
  afterEach,
  jest,
} from "@jest/globals";
import { PencaApp } from "../services/pencaApp.js";

describe("main.js integration tests", () => {
  beforeEach(() => {
    window.localStorage.clear();

    // Mock bootstrap Modal global
    window.bootstrap = {
      Modal: {
        getInstance: jest.fn(() => ({
          hide: jest.fn(),
        })),
      },
    };

    // Full DOM mock structure matching main.js queries with type="button"
    document.body.innerHTML = `
      <div id="view-login">
        <form id="login-form">
          <input id="inp-email" value="" />
          <input id="inp-password" value="" />
          <button id="btn-login" type="button">Login</button>
          <button id="btn-register" type="button">Register</button>
          <div id="login-error" class="d-none">
            <span id="login-error-msg"></span>
          </div>
        </form>
      </div>

      <div id="view-app" class="d-none">
        <div id="app-header-title">Penca App</div>
        <div id="dropdown-user-info"></div>
        <button id="dropdown-btn-logout">Logout Dropdown</button>

        <section id="view-predicciones"></section>
        <section id="view-posiciones" class="d-none" hidden></section>
        <section id="view-admin" class="d-none" hidden>
          <form id="form-nuevo-partido">
            <input id="inp-equipo-local" />
            <input id="inp-equipo-visitante" />
            <input id="inp-fecha-hora" />
            <div id="modal-partido-error" class="d-none">
              <span id="modal-partido-error-msg"></span>
            </div>
          </form>
          <button id="btn-modal-agregar" type="button">Add Match</button>
          <div id="admin-partidos-list"></div>
          <button id="btn-logout" type="button">Logout Button</button>
        </section>

        <div id="alerts"></div>
        <div id="partidos-list"></div>
        <div id="empty-partidos" class="d-none"></div>

        <div id="ranking-table" class="d-none">
          <table id="ranking-table-el">
            <tbody id="ranking-body"></tbody>
          </table>
        </div>
        <div id="empty-ranking" class="d-none"></div>
        <ul id="resultados-oficiales"></ul>
        <div id="empty-resultados" class="d-none"></div>

        <nav id="bottom-nav">
          <button id="nav-predicciones" class="bottom-nav-item bottom-nav-item--active"></button>
          <button id="nav-posiciones" class="bottom-nav-item"></button>
          <button id="nav-admin" class="bottom-nav-item d-none"></button>
        </nav>
      </div>

      <div id="modal-nuevo-partido"></div>
    `;
  });

  afterEach(() => {
    jest.resetModules();
  });

  test("displays login view by default when no session exists", async () => {
    await import("../main.js");
    expect(
      document.getElementById("view-login").classList.contains("d-none"),
    ).toBe(false);
    expect(
      document.getElementById("view-app").classList.contains("d-none"),
    ).toBe(true);
  });

  test("displays app view if a session is restored", async () => {
    const rawData = {
      usuarios: [
        { nombre: "Juan", id: "juan@test.com", puntos: 0, permisos: false },
      ],
      partidos: [],
      pronosticos: [],
      reglas: [],
      session: { userId: "juan@test.com" },
    };
    window.localStorage.setItem("penca_app_data", JSON.stringify(rawData));

    await import("../main.js");
    expect(
      document.getElementById("view-login").classList.contains("d-none"),
    ).toBe(true);
    expect(
      document.getElementById("view-app").classList.contains("d-none"),
    ).toBe(false);
  });

  test("handles login successfully and redirects to app view", async () => {
    await import("../main.js");
    document.getElementById("inp-email").value = "maria@penca.app";
    document.getElementById("btn-login").click();
    expect(
      document.getElementById("view-login").classList.contains("d-none"),
    ).toBe(true);
    expect(
      document.getElementById("view-app").classList.contains("d-none"),
    ).toBe(false);
  });

  test("handles login error and displays message on invalid email", async () => {
    await import("../main.js");
    document.getElementById("inp-email").value = "invalid-email";
    document.getElementById("btn-login").click();
    expect(document.getElementById("login-error-msg").textContent).toBe(
      "Ingresá un email válido.",
    );
    expect(
      document.getElementById("login-error").classList.contains("d-none"),
    ).toBe(false);
  });

  test("handles login via Enter keypress inside login form", async () => {
    await import("../main.js");
    document.getElementById("inp-email").value = "maria@penca.app";
    const form = document.getElementById("login-form");
    const event = new window.KeyboardEvent("keydown", {
      key: "Enter",
      bubbles: true,
    });
    form.dispatchEvent(event);
    expect(
      document.getElementById("view-login").classList.contains("d-none"),
    ).toBe(true);
  });

  test("ignores non-Enter keypresses inside login form", async () => {
    await import("../main.js");
    const form = document.getElementById("login-form");
    const event = new window.KeyboardEvent("keydown", {
      key: "Escape",
      bubbles: true,
    });
    form.dispatchEvent(event);
    expect(
      document.getElementById("view-login").classList.contains("d-none"),
    ).toBe(false);
  });

  test("handles register successfully", async () => {
    await import("../main.js");
    document.getElementById("inp-email").value = "new_user@test.com";
    document.getElementById("btn-register").click();
    expect(
      document.getElementById("view-login").classList.contains("d-none"),
    ).toBe(true);
    expect(document.getElementById("alerts").textContent).toContain(
      "Cuenta creada",
    );
  });

  test("handles register error on invalid input", async () => {
    await import("../main.js");
    document.getElementById("inp-email").value = "invalid";
    document.getElementById("btn-register").click();
    expect(
      document.getElementById("view-login").classList.contains("d-none"),
    ).toBe(false);
    expect(document.getElementById("login-error-msg").textContent).toBe(
      "Ingresá un email válido.",
    );
  });

  test("supports bottom navigation routing and triggers navbar titles for admin/normal user", async () => {
    const rawData = {
      usuarios: [
        { nombre: "Admin", id: "admin@penca.app", puntos: 0, permisos: true },
      ],
      partidos: [],
      pronosticos: [],
      reglas: [],
      session: { userId: "admin@penca.app" },
    };
    window.localStorage.setItem("penca_app_data", JSON.stringify(rawData));

    await import("../main.js");

    // Click positions tab
    document.getElementById("nav-posiciones").click();
    expect(
      document.getElementById("view-posiciones").classList.contains("d-none"),
    ).toBe(false);

    // Click admin tab (user is admin -> sets title "Admin — Partidos")
    document.getElementById("nav-admin").click();
    expect(
      document.getElementById("view-admin").classList.contains("d-none"),
    ).toBe(false);
    expect(document.getElementById("app-header-title").textContent).toBe(
      "Admin — Partidos",
    );
  });

  test("saves prediction via partidos-list click delegation and ignores non-button clicks", async () => {
    const rawData = {
      usuarios: [
        { nombre: "User", id: "user@test.com", puntos: 0, permisos: false },
      ],
      partidos: [
        {
          id: 1,
          equipo1: "Local",
          equipo2: "Visit",
          fecha: new Date(Date.now() + 100000).toISOString(),
          golesEquipo1: 0,
          golesEquipo2: 0,
          estado: "Próximo",
        },
      ],
      pronosticos: [],
      reglas: [],
      session: { userId: "user@test.com" },
    };
    window.localStorage.setItem("penca_app_data", JSON.stringify(rawData));

    await import("../main.js");

    const list = document.getElementById("partidos-list");
    list.innerHTML = `
      <div id="random-div">
        <input id="inp-goles-local-1" value="2" />
        <input id="inp-goles-visitante-1" value="1" />
        <button class="btn-guardar-pronostico" data-partido-id="1">Guardar</button>
      </div>
    `;

    // Click non-button element to test false branch of event delegation
    document.getElementById("random-div").click();

    // Click the actual save button
    list.querySelector(".btn-guardar-pronostico").click();
    expect(document.getElementById("alerts").textContent).toContain(
      "Pronóstico guardado",
    );
  });

  test("handles prediction save error", async () => {
    const rawData = {
      usuarios: [
        { nombre: "User", id: "user@test.com", puntos: 0, permisos: false },
      ],
      partidos: [
        {
          id: 1,
          equipo1: "Local",
          equipo2: "Visit",
          fecha: new Date(Date.now() + 100000).toISOString(),
          golesEquipo1: 0,
          golesEquipo2: 0,
          estado: "Próximo",
        },
      ],
      pronosticos: [],
      reglas: [],
      session: { userId: "user@test.com" },
    };
    window.localStorage.setItem("penca_app_data", JSON.stringify(rawData));

    await import("../main.js");

    const list = document.getElementById("partidos-list");
    list.innerHTML = `
      <div>
        <input id="inp-goles-local-1" value="-1" />
        <input id="inp-goles-visitante-1" value="1" />
        <button class="btn-guardar-pronostico" data-partido-id="1">Guardar</button>
      </div>
    `;

    list.querySelector(".btn-guardar-pronostico").click();
    expect(document.getElementById("alerts").textContent).toContain(
      "Ingresá un marcador válido",
    );
  });

  test("confirms match outcome as admin, ignores non-button and disabled clicks", async () => {
    const rawData = {
      usuarios: [
        { nombre: "Admin", id: "admin@penca.app", puntos: 0, permisos: true },
      ],
      partidos: [
        {
          id: 1,
          equipo1: "Local",
          equipo2: "Visit",
          fecha: new Date(Date.now() + 100000).toISOString(),
          golesEquipo1: 0,
          golesEquipo2: 0,
          estado: "Próximo",
        },
      ],
      pronosticos: [],
      reglas: [],
      session: { userId: "admin@penca.app" },
    };
    window.localStorage.setItem("penca_app_data", JSON.stringify(rawData));

    await import("../main.js");

    const adminList = document.getElementById("admin-partidos-list");
    adminList.innerHTML = `
      <div id="random-admin-div">
        <input id="admin-goles-local-1" value="3" />
        <input id="admin-goles-visitante-1" value="2" />
        <button class="btn-confirmar-resultado" data-partido-id="1">Confirmar</button>
        <button class="btn-confirmar-resultado" id="disabled-confirm-btn" data-partido-id="1" disabled>Confirmado</button>
      </div>
    `;

    // Click non-button element
    document.getElementById("random-admin-div").click();

    // Click disabled button (should do nothing)
    document.getElementById("disabled-confirm-btn").click();

    // Click active button
    adminList.querySelector(".btn-confirmar-resultado").click();
    expect(document.getElementById("alerts").textContent).toContain(
      "Resultado confirmado",
    );
  });

  test("handles admin confirm outcome error", async () => {
    const rawData = {
      usuarios: [
        { nombre: "Admin", id: "admin@penca.app", puntos: 0, permisos: true },
      ],
      partidos: [
        {
          id: 1,
          equipo1: "Local",
          equipo2: "Visit",
          fecha: new Date(Date.now() + 100000).toISOString(),
          golesEquipo1: 0,
          golesEquipo2: 0,
          estado: "Próximo",
        },
      ],
      pronosticos: [],
      reglas: [],
      session: { userId: "admin@penca.app" },
    };
    window.localStorage.setItem("penca_app_data", JSON.stringify(rawData));

    await import("../main.js");

    const adminList = document.getElementById("admin-partidos-list");
    adminList.innerHTML = `
      <div>
        <input id="admin-goles-local-1" value="-2" />
        <input id="admin-goles-visitante-1" value="2" />
        <button class="btn-confirmar-resultado" data-partido-id="1">Confirmar</button>
      </div>
    `;

    adminList.querySelector(".btn-confirmar-resultado").click();
    expect(document.getElementById("alerts").textContent).toContain(
      "Ingresá goles válidos",
    );
  });

  test("creates a new match as admin successfully", async () => {
    const rawData = {
      usuarios: [
        { nombre: "Admin", id: "admin@penca.app", puntos: 0, permisos: true },
      ],
      partidos: [],
      pronosticos: [],
      reglas: [],
      session: { userId: "admin@penca.app" },
    };
    window.localStorage.setItem("penca_app_data", JSON.stringify(rawData));

    await import("../main.js");

    document.getElementById("inp-equipo-local").value = "Uruguay";
    document.getElementById("inp-equipo-visitante").value = "Brazil";
    document.getElementById("inp-fecha-hora").value = new Date(
      Date.now() + 200000,
    )
      .toISOString()
      .slice(0, 16);

    document.getElementById("btn-modal-agregar").click();
    expect(document.getElementById("alerts").textContent).toContain(
      "Partido agregado",
    );
  });

  test("handles match creation error inside modal", async () => {
    const rawData = {
      usuarios: [
        { nombre: "Admin", id: "admin@penca.app", puntos: 0, permisos: true },
      ],
      partidos: [],
      pronosticos: [],
      reglas: [],
      session: { userId: "admin@penca.app" },
    };
    window.localStorage.setItem("penca_app_data", JSON.stringify(rawData));

    await import("../main.js");

    document.getElementById("inp-equipo-local").value = "Uruguay";
    document.getElementById("inp-equipo-visitante").value = "Uruguay";
    document.getElementById("inp-fecha-hora").value = new Date(
      Date.now() + 200000,
    )
      .toISOString()
      .slice(0, 16);

    document.getElementById("btn-modal-agregar").click();

    const errorBox = document.getElementById("modal-partido-error");
    expect(errorBox.classList.contains("d-none")).toBe(false);
    expect(
      document.getElementById("modal-partido-error-msg").textContent,
    ).toContain("deben ser distintos");
  });

  test("handles logout via btn-logout click", async () => {
    const rawData = {
      usuarios: [
        { nombre: "User", id: "user@test.com", puntos: 0, permisos: false },
      ],
      partidos: [],
      pronosticos: [],
      reglas: [],
      session: { userId: "user@test.com" },
    };
    window.localStorage.setItem("penca_app_data", JSON.stringify(rawData));

    await import("../main.js");

    document.getElementById("btn-logout").click();
    expect(
      document.getElementById("view-login").classList.contains("d-none"),
    ).toBe(false);
    expect(
      document.getElementById("view-app").classList.contains("d-none"),
    ).toBe(true);
  });

  test("handles logout via dropdown-btn-logout click", async () => {
    const rawData = {
      usuarios: [
        { nombre: "User", id: "user@test.com", puntos: 0, permisos: false },
      ],
      partidos: [],
      pronosticos: [],
      reglas: [],
      session: { userId: "user@test.com" },
    };
    window.localStorage.setItem("penca_app_data", JSON.stringify(rawData));

    await import("../main.js");

    document.getElementById("dropdown-btn-logout").click();
    expect(
      document.getElementById("view-login").classList.contains("d-none"),
    ).toBe(false);
  });

  test("handles navigation title fallback when user is mocked to null", async () => {
    const rawData = {
      usuarios: [
        { nombre: "User", id: "user@test.com", puntos: 0, permisos: false },
      ],
      partidos: [],
      pronosticos: [],
      reglas: [],
      session: { userId: "user@test.com" },
    };
    window.localStorage.setItem("penca_app_data", JSON.stringify(rawData));

    // Intercept loaded PencaApp instance via load() spy
    let loadedApp = null;
    const originalLoad = PencaApp.load;
    PencaApp.load = function () {
      loadedApp = originalLoad.apply(this, arguments);
      return loadedApp;
    };

    await import("../main.js");

    // Force getUsuarioActual to return null
    if (loadedApp) {
      loadedApp.getUsuarioActual = () => null;
    }

    // Trigger navigation on positions button
    document.getElementById("nav-posiciones").click();

    expect(document.getElementById("app-header-title").textContent).toBe(
      "Posiciones",
    );

    // Restore original method
    PencaApp.load = originalLoad;
  });
});
