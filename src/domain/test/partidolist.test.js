import { expect, test, describe } from "@jest/globals";
import Partido from "../partido.js";
import PartidoList from "../partidolist.js";

describe("PartidoList class tests", () => {
  test("Create an empty partido list", () => {
    let list = new PartidoList();
    expect(list.obtenerTodos().length).toBe(0);
  });

  test("agregarPartido adds a valid Partido instance", () => {
    let list = new PartidoList();
    let partido = new Partido("Uruguay", "Argentina", new Date(), 1);
    list.agregarPartido(partido);

    expect(list.obtenerTodos().length).toBe(1);
    expect(list.obtenerTodos()[0]).toBe(partido);
  });

  test("agregarPartido throws an error if object is not Partido", () => {
    let list = new PartidoList();
    expect(() => list.agregarPartido({})).toThrow(
      "El objeto a agregar debe de ser una instancia de la clase Partido",
    );
    expect(() => list.agregarPartido(null)).toThrow(
      "El objeto a agregar debe de ser una instancia de la clase Partido",
    );
  });

  test("buscarPartidoId returns the correct partido", () => {
    let list = new PartidoList();
    let partido1 = new Partido("Uruguay", "Argentina", new Date(), 1);
    let partido2 = new Partido("Brasil", "Chile", new Date(), 2);

    list.agregarPartido(partido1);
    list.agregarPartido(partido2);

    expect(list.buscarPartidoId(1)).toBe(partido1);
    expect(list.buscarPartidoId(2)).toBe(partido2);
    expect(list.buscarPartidoId(3)).toBeUndefined();
  });
});
