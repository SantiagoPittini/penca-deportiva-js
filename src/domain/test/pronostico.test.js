import {
  expect,
  test,
  describe,
  beforeEach,
  afterEach,
  jest,
} from "@jest/globals";
import Pronostico from "../pronostico.js";
import Usuario from "../usuario.js";

describe("Pronostico class tests", () => {
  beforeEach(() => {
    // Mock the global function 'buscarReglasAplica' which is undefined in the code
    global.buscarReglasAplica = jest.fn(() => []);
  });

  afterEach(() => {
    delete global.buscarReglasAplica;
  });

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

  test("asignarPuntos exact match gives 6 points", () => {
    let usuario = new Usuario("Test", "test@test.com");
    let partido = {
      golesEquipo1: 2,
      golesEquipo2: 1,
      equipo1: "Eq1",
      equipo2: "Eq2",
    };
    let pronostico = new Pronostico(1, usuario, partido, 2, 1);

    pronostico.asginarPuntos(partido);

    expect(usuario.puntos).toBe(6);
  });

  test("asignarPuntos diff match gives 3 points", () => {
    let usuario = new Usuario("Test", "test@test.com");
    // We mock obtenerDiferenciaGoles on the object since the original code expects it
    let partido = {
      golesEquipo1: 3,
      golesEquipo2: 1,
      equipo1: "Eq1",
      equipo2: "Eq2",
      obtenerDiferenciaGoles: () => 2,
    };
    // Pronostico predicts 2-0, which has diff 2, same as actual match diff (2)
    let pronostico = new Pronostico(1, usuario, partido, 2, 0);

    pronostico.asginarPuntos(partido);

    expect(usuario.puntos).toBe(3);
  });

  test("asignarPuntos winner match for equipo1 gives 1 point", () => {
    let usuario = new Usuario("Test", "test@test.com");
    let partido = {
      golesEquipo1: 2,
      golesEquipo2: 1,
      equipo1: "Eq1",
      equipo2: "Eq2",
      obtenerDiferenciaGoles: () => 1,
      obtenerGanador: "Eq1", // Using string because original code does `partido.obtenerGanador == partido.equipo1`
    };
    // Diff is different, exact is different, but winner is the same (Eq1)
    let pronostico = new Pronostico(1, usuario, partido, 3, 0);

    pronostico.asginarPuntos(partido);

    expect(usuario.puntos).toBe(1);
  });

  test("asignarPuntos winner match for equipo2 gives 1 point", () => {
    let usuario = new Usuario("Test", "test@test.com");
    let partido = {
      golesEquipo1: 1,
      golesEquipo2: 2,
      equipo1: "Eq1",
      equipo2: "Eq2",
      obtenerDiferenciaGoles: () => 1,
      obtenerGanador: "Eq2",
    };
    let pronostico = new Pronostico(1, usuario, partido, 0, 3);

    pronostico.asginarPuntos(partido);

    expect(usuario.puntos).toBe(1);
  });

  test("asignarPuntos applies rule multiplier", () => {
    let usuario = new Usuario("Test", "test@test.com");
    let partido = {
      golesEquipo1: 2,
      golesEquipo2: 1,
      equipo1: "Eq1",
      equipo2: "Eq2",
    };
    let pronostico = new Pronostico(1, usuario, partido, 2, 1);

    // Mock multiplier rule returning 2
    global.buscarReglasAplica = jest.fn(() => [{ multiplicador: 2 }]);

    pronostico.asginarPuntos(partido);

    expect(usuario.puntos).toBe(12); // 6 * 2
  });
});
