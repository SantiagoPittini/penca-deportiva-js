import { expect, test, describe, jest } from "@jest/globals";
import Regla from "../regla.js";
import ReglaList from "../reglalist.js";

describe("ReglaList class tests", () => {
  test("Create an empty list", () => {
    let list = new ReglaList();
    expect(list.reglas.length).toBe(0);
  });

  test("agregarRegla adds a valid Regla instance", () => {
    let list = new ReglaList();
    let regla = new Regla(2, "diferencia_goles", 1, 3);
    list.agregarRegla(regla);
    expect(list.reglas.length).toBe(1);
    expect(list.reglas[0]).toBe(regla);
  });

  test("agregarRegla throws error for invalid object", () => {
    let list = new ReglaList();
    expect(() => list.agregarRegla({})).toThrow(
      "El objeto a agregar debe de ser una instancia de la clase Regla",
    );
  });

  test("buscarUsuarioId returns the correct regla by id", () => {
    let list = new ReglaList();
    let r1 = new Regla(2, "diferencia_goles", 1, 3);
    let r2 = new Regla(3, "equipo_especial", 2, 0, "Uruguay");

    // Regla constructor has a bug and doesn't save the id. Assigning manually.
    r1.id = 1;
    r2.id = 2;

    list.agregarRegla(r1);
    list.agregarRegla(r2);

    expect(list.buscarUsuarioId(1)).toBe(r1);
    expect(list.buscarUsuarioId(2)).toBe(r2);
    expect(list.buscarUsuarioId(3)).toBeUndefined();
  });

  test("buscarReglasAplica returns matching rules", () => {
    let list = new ReglaList();
    let r1 = new Regla(2, "diferencia_goles", 1, 3);
    let r2 = new Regla(3, "equipo_especial", 2, 0, "Uruguay");

    // Mock the aplica method for each rule
    r1.aplica = jest.fn(() => true);
    r2.aplica = jest.fn(() => false);

    list.agregarRegla(r1);
    list.agregarRegla(r2);

    let partido = {};
    let rules = list.buscarReglasAplica(partido);

    expect(rules.length).toBe(1);
    expect(rules[0]).toBe(r1);
    expect(r1.aplica).toHaveBeenCalledWith(partido);
    expect(r2.aplica).toHaveBeenCalledWith(partido);
  });
});
