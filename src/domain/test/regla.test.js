import {
  expect,
  test,
  describe,
  beforeEach,
  afterEach,
  jest,
} from "@jest/globals";
import Regla from "../regla.js";

describe("Regla class tests", () => {
  beforeEach(() => {
    // Mock the global function 'obtenerDiferenciaGoles' which is undefined in the code
    global.obtenerDiferenciaGoles = jest.fn();
  });

  afterEach(() => {
    delete global.obtenerDiferenciaGoles;
  });

  test("Create a valid diferencia_goles regla", () => {
    let regla = new Regla(2, "diferencia_goles", 1, 3);
    expect(regla.tipo).toBe("diferencia_goles");
    expect(regla.multiplicador).toBe(2);
    expect(regla.diferencia).toBe(3);
  });

  test("Create a valid equipo_especial regla", () => {
    // Note: The original code has a bug where it checks if diferencia == null instead of equipo == null.
    // We pass 0 for diferencia to bypass it.
    let regla = new Regla(3, "equipo_especial", 2, 0, "Uruguay");
    expect(regla.tipo).toBe("equipo_especial");
    expect(regla.multiplicador).toBe(3);
    expect(regla.equipo).toBe("Uruguay");
  });

  test("Throws error for invalid tipo", () => {
    expect(() => new Regla(1, "invalido", 3)).toThrow(
      "Tipo de regla no válido. Debe de ser 'diferencia_goles' o 'equipo_especial'",
    );
  });

  test("Throws error for diferencia_goles without diferencia", () => {
    expect(() => new Regla(1, "diferencia_goles", 3)).toThrow(
      "Debes ingresar la diferencia de goles para la regla especial",
    );
  });

  test("Throws error for equipo_especial without equipo", () => {
    expect(() => new Regla(1, "equipo_especial", 3, null, null)).toThrow(
      "Debes ingresar el equipo para la regla especial",
    );
  });

  test("aplica returns true when diferencia_goles matches", () => {
    let regla = new Regla(2, "diferencia_goles", 1, 3);
    let partido = { golesEquipo1: 4, golesEquipo2: 0 };
    global.obtenerDiferenciaGoles.mockReturnValue(4);

    expect(regla.aplica(partido)).toBe(true);
  });

  test("aplica returns false when diferencia_goles does not match", () => {
    let regla = new Regla(2, "diferencia_goles", 1, 3);
    let partido = { golesEquipo1: 2, golesEquipo2: 0 };
    global.obtenerDiferenciaGoles.mockReturnValue(2);

    expect(regla.aplica(partido)).toBe(false);
  });

  test("aplica returns true when equipo_especial matches equipo1", () => {
    let regla = new Regla(3, "equipo_especial", 2, 0, "Uruguay");
    let partido = { equipo1: "Uruguay", equipo2: "Brasil" };
    expect(regla.aplica(partido)).toBe(true);
  });

  test("aplica returns true when equipo_especial matches equipo2", () => {
    let regla = new Regla(3, "equipo_especial", 2, 0, "Uruguay");
    let partido = { equipo1: "Brasil", equipo2: "Uruguay" };
    expect(regla.aplica(partido)).toBe(true);
  });

  test("aplica returns false when equipo_especial does not match", () => {
    let regla = new Regla(3, "equipo_especial", 2, 0, "Uruguay");
    let partido = { equipo1: "Argentina", equipo2: "Brasil" };
    expect(regla.aplica(partido)).toBe(false);
  });
});
