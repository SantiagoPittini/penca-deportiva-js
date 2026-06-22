import { expect, test, describe } from "@jest/globals";
import Pronostico from "../pronostico.js";
import PronosticoList from "../pronosticolist.js";

describe("PronosticoList class tests", () => {
  test("Create an empty list", () => {
    let list = new PronosticoList();
    expect(list.pronosticos.length).toBe(0);
  });

  test("agregarPronostico adds a valid Pronostico instance", () => {
    let list = new PronosticoList();
    let pronostico = new Pronostico(1, {}, {}, 0, 0);
    list.agregarPronostico(pronostico);
    expect(list.pronosticos.length).toBe(1);
    expect(list.pronosticos[0]).toBe(pronostico);
  });

  test("agregarPronostico throws error for invalid object", () => {
    let list = new PronosticoList();
    expect(() => list.agregarPronostico({})).toThrow(
      "El objeto a agregar debe de ser una instancia de la clase Pronostico",
    );
    expect(() => list.agregarPronostico(null)).toThrow(
      "El objeto a agregar debe de ser una instancia de la clase Pronostico",
    );
  });

  test("buscarPorUsuario returns matching pronosticos", () => {
    let list = new PronosticoList();
    let usuario1 = { id: 1 };
    let usuario2 = { id: 2 };

    let p1 = new Pronostico(1, usuario1, {}, 0, 0);
    let p2 = new Pronostico(2, usuario1, {}, 1, 1);
    let p3 = new Pronostico(3, usuario2, {}, 2, 2);

    list.agregarPronostico(p1);
    list.agregarPronostico(p2);
    list.agregarPronostico(p3);

    let res = list.buscarPorUsuario(usuario1);
    expect(res.length).toBe(2);
    expect(res).toContain(p1);
    expect(res).toContain(p2);
  });

  test("buscarPorPartido returns matching pronosticos", () => {
    let list = new PronosticoList();
    let partido1 = { id: 1 };
    let partido2 = { id: 2 };

    let p1 = new Pronostico(1, {}, partido1, 0, 0);
    let p2 = new Pronostico(2, {}, partido1, 1, 1);
    let p3 = new Pronostico(3, {}, partido2, 2, 2);

    list.agregarPronostico(p1);
    list.agregarPronostico(p2);
    list.agregarPronostico(p3);

    let res = list.buscarPorPartido(partido1);
    expect(res.length).toBe(2);
    expect(res).toContain(p1);
    expect(res).toContain(p2);
  });

  test("buscarPorUsuarioYPartido returns the correct pronostico", () => {
    let list = new PronosticoList();
    let usuario = { id: 1 };
    let partido = { id: 2 };

    let p1 = new Pronostico(1, usuario, partido, 0, 0);
    list.agregarPronostico(p1);

    expect(list.buscarPorUsuarioYPartido(usuario, partido)).toBe(p1);
    expect(list.buscarPorUsuarioYPartido({ id: 99 }, partido)).toBeUndefined();
  });
});
