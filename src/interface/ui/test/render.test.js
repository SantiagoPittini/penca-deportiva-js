/**
 * @jest-environment jsdom
 */

import { expect, test, describe, beforeEach, jest } from "@jest/globals";
import {
  renderPredicciones,
  renderPosiciones,
  renderAdmin,
  renderApp,
} from "../render.js";
import Partido from "../../../domain/partido.js";
import Usuario from "../../../domain/usuario.js";

describe("render.js UI tests", () => {
  beforeEach(() => {
    // Set up DOM layout matching index.html
    document.body.innerHTML = `
      <div id="app-header-title"></div>
      <div id="nav-admin" class="d-none"></div>
      <div id="dropdown-user-info"></div>
      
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
      
      <div id="admin-partidos-list"></div>
    `;
  });

  describe("renderPredicciones tests", () => {
    test("renders empty state when no matches exist", () => {
      const mockApp = {
        partidoList: { partidos: [] },
      };
      renderPredicciones(mockApp, { id: "user@test.com" });

      expect(
        document.getElementById("empty-partidos").classList.contains("d-none"),
      ).toBe(false);
      expect(document.getElementById("partidos-list").innerHTML).toBe("");
    });

    test("renders matches sorted by date, with prediction input or blocked status", () => {
      const p1 = new Partido(
        "Local A",
        "Visitante B",
        new Date(Date.now() + 100000),
        1,
      );
      const p2 = new Partido(
        "Local C",
        "Visitante D",
        new Date(Date.now() - 100000),
        2,
      );
      const p3 = new Partido(
        "Local E",
        "Visitante F",
        new Date(Date.now() + 200000),
        3,
      );

      const mockApp = {
        partidoList: { partidos: [p3, p1, p2] },
        partidoEstaAbierto: (p) => p.estado === "Próximo",
        pronosticoList: {
          buscarPorUsuarioYPartido: (user, part) => {
            if (part.id === 1) {
              return { goles1: 2, goles2: 1 };
            }
            return null;
          },
        },
      };

      p1.estado = "Próximo";
      p2.estado = "Finalizado";
      p3.estado = "Próximo";

      renderPredicciones(mockApp, { id: "user@test.com" });

      expect(
        document.getElementById("empty-partidos").classList.contains("d-none"),
      ).toBe(true);

      const listContainer = document.getElementById("partidos-list");
      const cardElements = listContainer.querySelectorAll(".partido-card");
      expect(cardElements.length).toBe(3);

      // Verify sorting: p2 (past/finalized) should be first, then p1 (future), then p3 (future)
      // Wait, let's verify sort: Sort is: (a, b) => new Date(a.fecha) - new Date(b.fecha)
      // So chronologically p2 (-100000) is first, p1 (+100000) is second, p3 (+200000) is third.
      expect(cardElements[0].getAttribute("data-partido-id")).toBe("2");
      expect(cardElements[1].getAttribute("data-partido-id")).toBe("1");
      expect(cardElements[2].getAttribute("data-partido-id")).toBe("3");

      // Verify states:
      // p2 is closed/finalized (no prediction) -> show blocked status and read-only placeholder
      expect(cardElements[0].classList.contains("partido-card--cerrado")).toBe(
        true,
      );
      expect(cardElements[0].querySelector(".partido-bloqueado")).toBeTruthy();

      // p1 is open (state "Próximo") with prediction (2-1) -> show inputs and current prediction success text
      expect(cardElements[1].classList.contains("partido-card--cerrado")).toBe(
        false,
      );
      const textNode = cardElements[1].querySelector(".text-success");
      expect(textNode.textContent).toContain("Pronóstico actual: 2 — 1");

      // p3 is open with no prediction -> inputs are empty, no success text
      expect(cardElements[2].querySelector(".text-success")).toBeFalsy();
    });

    test("renders closed match with existing prediction", () => {
      const p1 = new Partido("Local A", "Visitante B", new Date(), 1);
      p1.estado = "En Curso"; // Closed

      const mockApp = {
        partidoList: { partidos: [p1] },
        partidoEstaAbierto: () => false,
        pronosticoList: {
          buscarPorUsuarioYPartido: () => ({ goles1: 3, goles2: 2 }),
        },
      };

      renderPredicciones(mockApp, { id: "user@test.com" });

      const listContainer = document.getElementById("partidos-list");
      expect(
        listContainer
          .querySelector(".partido-marcador--readonly")
          .getAttribute("aria-label"),
      ).toContain("Pronóstico registrado: 3 a 2");
    });
  });

  describe("renderPosiciones tests", () => {
    test("renders empty state when no finished matches exist", () => {
      const mockApp = {
        hayPartidosFinalizados: () => false,
        obtenerRanking: () => [],
        obtenerPartidosFinalizados: () => [],
      };

      renderPosiciones(mockApp, { id: "user@test.com" });

      expect(
        document.getElementById("ranking-table").classList.contains("d-none"),
      ).toBe(true);
      expect(
        document.getElementById("empty-ranking").classList.contains("d-none"),
      ).toBe(false);
      expect(
        document
          .getElementById("empty-resultados")
          .classList.contains("d-none"),
      ).toBe(false);
    });

    test("renders ranking table and results list when finished matches exist", () => {
      const u1 = new Usuario("Maria", "maria@test.com", 12, false);
      const u2 = new Usuario("Juan", "juan@test.com", 6, false);

      const p1 = new Partido("A", "B", new Date(Date.now() - 10000), 1);
      p1.registrarResultado(2, 1);
      const p2 = new Partido("C", "D", new Date(Date.now() - 5000), 2);
      p2.registrarResultado(0, 0);

      const mockApp = {
        hayPartidosFinalizados: () => true,
        obtenerRanking: () => [u1, u2],
        obtenerPartidosFinalizados: () => [p1, p2],
      };

      renderPosiciones(mockApp, u2); // Current user is Juan

      expect(
        document.getElementById("ranking-table").classList.contains("d-none"),
      ).toBe(false);
      expect(
        document.getElementById("empty-ranking").classList.contains("d-none"),
      ).toBe(true);
      expect(
        document
          .getElementById("empty-resultados")
          .classList.contains("d-none"),
      ).toBe(true);

      const rows = document
        .getElementById("ranking-body")
        .querySelectorAll("tr");
      expect(rows.length).toBe(2);

      // u2 (Juan) is second and should have current user class
      expect(rows[1].classList.contains("ranking-row--current-user")).toBe(
        true,
      );
      expect(rows[1].innerHTML).toContain("(Tú)");

      const results = document
        .getElementById("resultados-oficiales")
        .querySelectorAll("li");
      expect(results.length).toBe(2);
      expect(results[0].textContent).toContain("0 — 0");
      expect(results[1].textContent).toContain("2 — 1");
    });
  });

  describe("renderAdmin tests", () => {
    test("renders matches with inputs for admin", () => {
      const p1 = new Partido("Local A", "Visitante B", new Date(), 1);
      const p2 = new Partido("Local C", "Visitante D", new Date(), 2);
      p2.registrarResultado(3, 3); // Finalized

      const mockApp = {
        partidoList: { partidos: [p1, p2] },
        partidoGrupos: {
          get: (id) => (id === 1 ? "Grupo A" : undefined),
        },
      };

      renderAdmin(mockApp);

      const rows = document
        .getElementById("admin-partidos-list")
        .querySelectorAll(".admin-partido-row");
      expect(rows.length).toBe(2);

      // p1 is not finalized -> inputs are enabled
      const inputs1 = rows[0].querySelectorAll("input");
      expect(inputs1[0].disabled).toBe(false);
      expect(inputs1[1].disabled).toBe(false);
      expect(rows[0].querySelector("button").disabled).toBe(false);

      // p2 is finalized -> inputs are disabled and contain scores
      const inputs2 = rows[1].querySelectorAll("input");
      expect(inputs2[0].disabled).toBe(true);
      expect(inputs2[0].value).toBe("3");
      expect(inputs2[1].disabled).toBe(true);
      expect(inputs2[1].value).toBe("3");
      expect(rows[1].querySelector("button").disabled).toBe(true);
    });
  });

  describe("renderApp tests", () => {
    test("does nothing if no user is logged in", () => {
      const mockApp = {
        getUsuarioActual: () => null,
        actualizarEstadosPartidos: jest.fn(),
      };
      renderApp(mockApp, {});
      expect(mockApp.actualizarEstadosPartidos).not.toHaveBeenCalled();
    });

    test("sets headers and renders all sections based on privileges", () => {
      const u = new Usuario("Admin Name", "admin@penca.app", 0, true);
      const mockApp = {
        getUsuarioActual: () => u,
        actualizarEstadosPartidos: jest.fn(),
        partidoList: { partidos: [] },
        hayPartidosFinalizados: () => false,
        obtenerRanking: () => [],
        obtenerPartidosFinalizados: () => [],
      };
      const mockAuth = {
        esAdmin: () => true,
      };

      renderApp(mockApp, mockAuth);

      expect(mockApp.actualizarEstadosPartidos).toHaveBeenCalled();
      expect(document.getElementById("app-header-title").textContent).toBe(
        "Admin — Partidos",
      );
      expect(
        document.getElementById("nav-admin").classList.contains("d-none"),
      ).toBe(false);
      expect(
        document.getElementById("dropdown-user-info").textContent,
      ).toContain("Admin Name");
    });
  });

  describe("date formatting branches", () => {
    test("formats date as Hoy, Mañana or full Date", () => {
      const mockApp = {
        partidoList: {
          partidos: [
            new Partido("A", "B", new Date(), 1), // Hoy
            new Partido(
              "C",
              "D",
              new Date(Date.now() + 24 * 60 * 60 * 1000),
              2,
            ), // Mañana
            new Partido(
              "E",
              "F",
              new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
              3,
            ), // Futuro lejano
          ],
        },
        partidoEstaAbierto: () => true,
        pronosticoList: { buscarPorUsuarioYPartido: () => null },
      };

      renderPredicciones(mockApp, { id: "u" });

      const dates = document
        .getElementById("partidos-list")
        .querySelectorAll(".partido-fecha");
      expect(dates[0].textContent).toContain("Hoy");
      expect(dates[1].textContent).toContain("Mañana");
      expect(dates[2].textContent).not.toContain("Hoy");
      expect(dates[2].textContent).not.toContain("Mañana");
    });
  });
});
