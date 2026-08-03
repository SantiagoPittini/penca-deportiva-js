import { expect, test, describe } from "@jest/globals";
import Pronostico from "../pronostico.js";
import Usuario from "../usuario.js";

describe("Pronostico class tests", () => {
  test("Create a pronostico", () => {
    let usuario = new Usuario("Test", "test@test.com");
    let partido = { id: 1 };
    let pronostico = new Pronostico(1, usuario, partido, 2, 1);

    expect(pronostico.id).toBe(1);
    expect(pronostico.usuario).toBe(usuario);
    expect(pronostico.partido).toBe(partido);
    expect(pronostico.goles1).toBe(2);
    expect(pronostico.goles2).toBe(1);
  });

  test("cambiarPronostico updates goals", () => {
    let usuario = new Usuario("Test", "test@test.com");
    let pronostico = new Pronostico(1, usuario, {}, 2, 1);

    pronostico.cambiarPronostico(3, 0);
    expect(pronostico.goles1).toBe(3);
    expect(pronostico.goles2).toBe(0);
  });
});
