import { expect, test, describe } from "@jest/globals";
import Partido from "../partido.js";

describe("Partido class tests", () => {
  test("Create a partido with default values", () => {
    let partido = new Partido(
      "Uruguay",
      "Argentina",
      new Date("2026-07-15"),
      1,
    );
    expect(partido.equipo1).toBe("Uruguay");
    expect(partido.equipo2).toBe("Argentina");
    expect(partido.id).toBe(1);
    expect(partido.golesEquipo1).toBe(0);
    expect(partido.golesEquipo2).toBe(0);
    expect(partido.estado).toBe("Próximo");
  });

  test("registrarResultado with valid positive goals", () => {
    let partido = new Partido(
      "Uruguay",
      "Argentina",
      new Date("2026-07-15"),
      1,
    );
    partido.registrarResultado(2, 1);
    expect(partido.golesEquipo1).toBe(2);
    expect(partido.golesEquipo2).toBe(1);
    expect(partido.estado).toBe("Finalizado");
  });

  test("registrarResultado throws error if goals are negative", () => {
    let partido = new Partido(
      "Uruguay",
      "Argentina",
      new Date("2026-07-15"),
      1,
    );
    expect(() => partido.registrarResultado(-1, 2)).toThrow(
      "Los goles no pueden ser negativos",
    );
    expect(() => partido.registrarResultado(2, -1)).toThrow(
      "Los goles no pueden ser negativos",
    );
  });

  test("obtenerDifereniaGoles throws error if match is not finished", () => {
    let partido = new Partido(
      "Uruguay",
      "Argentina",
      new Date("2026-07-15"),
      1,
    );
    expect(() => partido.obtenerDifereniaGoles()).toThrow(
      "El partido no ha finalizado",
    );
  });

  test("obtenerDifereniaGoles calculates correctly when finished", () => {
    let partido = new Partido(
      "Uruguay",
      "Argentina",
      new Date("2026-07-15"),
      1,
    );
    partido.registrarResultado(3, 1);
    expect(partido.obtenerDifereniaGoles()).toBe(2);

    partido.registrarResultado(1, 3);
    expect(partido.obtenerDifereniaGoles()).toBe(2);

    partido.registrarResultado(2, 2);
    expect(partido.obtenerDifereniaGoles()).toBe(0);
  });

  test("obtenerGanador returns string if match is not finished", () => {
    let partido = new Partido(
      "Uruguay",
      "Argentina",
      new Date("2026-07-15"),
      1,
    );
    expect(partido.obtenerGanador()).toBe("El partido aún no se ha jugado");
  });

  test("obtenerGanador returns correct winner or tie when finished", () => {
    let partido = new Partido(
      "Uruguay",
      "Argentina",
      new Date("2026-07-15"),
      1,
    );

    partido.registrarResultado(2, 1);
    expect(partido.obtenerGanador()).toBe("Uruguay");

    partido.registrarResultado(1, 2);
    expect(partido.obtenerGanador()).toBe("Argentina");

    partido.registrarResultado(2, 2);
    expect(partido.obtenerGanador()).toBe("Empate");
  });
});
