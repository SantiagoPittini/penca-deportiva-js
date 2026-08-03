import {
  expect,
  test,
  describe,
  beforeEach,
  afterEach,
  jest,
} from "@jest/globals";
import {
  PencaApp,
  nombreDesdeEmail,
  esAdminEmail,
  ADMIN_EMAIL,
} from "../pencaApp.js";
import Regla from "../../../domain/regla.js";
import Partido from "../../../domain/partido.js";

describe("PencaApp Helper Functions", () => {
  test("nombreDesdeEmail formats name correctly", () => {
    expect(nombreDesdeEmail("juan.perez@test.com")).toBe("Juan perez");
    expect(nombreDesdeEmail("maria@test.com")).toBe("Maria");
  });

  test("esAdminEmail returns true for admin email", () => {
    expect(esAdminEmail(ADMIN_EMAIL)).toBe(true);
    expect(esAdminEmail("user@test.com")).toBe(false);
  });
});

describe("PencaApp core logic", () => {
  let store = {};

  beforeEach(() => {
    jest.clearAllMocks();
    store = {};
    global.localStorage = {
      getItem: jest.fn((key) => store[key] || null),
      setItem: jest.fn((key, value) => {
        store[key] = value.toString();
      }),
      removeItem: jest.fn((key) => {
        delete store[key];
      }),
      clear: jest.fn(() => {
        store = {};
      }),
    };
  });

  afterEach(() => {
    delete global.localStorage;
  });

  test("load initializes app with default data if storage is empty", () => {
    let app = PencaApp.load();
    expect(app.usuarioList.usuarios.length).toBeGreaterThan(0);
    expect(app.partidoList.partidos.length).toBeGreaterThan(0);
    expect(global.localStorage.setItem).toHaveBeenCalled();
  });

  test("load restores app from raw data", () => {
    let raw = {
      usuarios: [
        { nombre: "Test", id: "test@test.com", puntos: 0, permisos: false },
      ],
      partidos: [
        {
          id: 1,
          equipo1: "E1",
          equipo2: "E2",
          fecha: new Date().toISOString(),
          golesEquipo1: 0,
          golesEquipo2: 0,
          estado: "Próximo",
          grupo: "A",
        },
      ],
      pronosticos: [],
      reglas: [],
      session: null,
      nextPronosticoId: 1,
      nextPartidoId: 2,
    };
    store["penca_app_data"] = JSON.stringify(raw);
    let app = PencaApp.load();
    expect(app.usuarioList.usuarios.length).toBe(1);
    expect(app.partidoList.partidos.length).toBe(1);
  });

  test("crearUsuario creates user and saves", () => {
    let app = new PencaApp();
    let usuario = app.crearUsuario("test@test.com", "Test Name");
    expect(usuario.id).toBe("test@test.com");
    expect(usuario.nombre).toBe("Test Name");
    expect(app.usuarioList.usuarios).toContain(usuario);
    expect(global.localStorage.setItem).toHaveBeenCalled();

    // Trigger nombreDesdeEmail fallback branch
    let usuario2 = app.crearUsuario("no_name@test.com");
    expect(usuario2.nombre).toBe("No name");
  });

  test("setSession and clearSession update state and save", () => {
    let app = new PencaApp();
    let usuario = app.crearUsuario("test@test.com", "Test");

    app.setSession(usuario);
    expect(app.session).toEqual({ userId: "test@test.com" });
    expect(app.getUsuarioActual()).toBe(usuario);

    app.clearSession();
    expect(app.session).toBeNull();
    expect(app.getUsuarioActual()).toBeNull();
  });

  test("agregarPartido throws error if teams are same", () => {
    let app = new PencaApp();
    expect(() =>
      app.agregarPartido("A", "A", new Date().toISOString()),
    ).toThrow("El equipo local y visitante deben ser distintos.");
  });

  test("agregarPartido throws error if date is past", () => {
    let app = new PencaApp();
    let pastDate = new Date(Date.now() - 100000).toISOString();
    expect(() => app.agregarPartido("A", "B", pastDate)).toThrow(
      "La fecha del partido debe ser posterior al momento actual.",
    );
  });

  test("agregarPartido adds match correctly", () => {
    let app = new PencaApp();
    let futureDate = new Date(Date.now() + 100000).toISOString();
    let p = app.agregarPartido("A", "B", futureDate);
    expect(p.equipo1).toBe("A");
    expect(p.equipo2).toBe("B");
    expect(app.partidoList.partidos).toContain(p);
  });

  test("guardarPronostico throws error for non-existent match", () => {
    let app = new PencaApp();
    let usuario = app.crearUsuario("test@test.com", "Test");
    expect(() => app.guardarPronostico(usuario, 999, 1, 1)).toThrow(
      "Partido no encontrado.",
    );
  });

  test("guardarPronostico throws error for finished match", () => {
    let app = new PencaApp();
    let usuario = app.crearUsuario("test@test.com", "Test");
    let futureDate = new Date(Date.now() + 100000).toISOString();
    let p = app.agregarPartido("A", "B", futureDate);
    p.estado = "Finalizado";
    expect(() => app.guardarPronostico(usuario, p.id, 1, 1)).toThrow(
      "No se puede modificar el pronóstico de un partido en curso o finalizado.",
    );
  });

  test("guardarPronostico throws error for invalid goals", () => {
    let app = new PencaApp();
    let usuario = app.crearUsuario("test@test.com", "Test");
    let futureDate = new Date(Date.now() + 100000).toISOString();
    let p = app.agregarPartido("A", "B", futureDate);
    expect(() => app.guardarPronostico(usuario, p.id, -1, 1)).toThrow(
      "Ingresá un marcador válido (números enteros ≥ 0).",
    );
  });

  test("guardarPronostico creates or updates prediction", () => {
    let app = new PencaApp();
    let usuario = app.crearUsuario("test@test.com", "Test");
    let futureDate = new Date(Date.now() + 100000).toISOString();
    let p = app.agregarPartido("A", "B", futureDate);

    // Create
    let pr = app.guardarPronostico(usuario, p.id, 2, 1);
    expect(pr.goles1).toBe(2);
    expect(app.pronosticoList.pronosticos).toContain(pr);

    // Update
    app.guardarPronostico(usuario, p.id, 3, 1);
    expect(pr.goles1).toBe(3);
  });

  test("confirmarResultado assigns exact points properly (6 pts)", () => {
    let app = new PencaApp();
    let usuario = app.crearUsuario("test@test.com", "Test");
    let futureDate = new Date(Date.now() + 100000).toISOString();
    let p = app.agregarPartido("A", "B", futureDate);

    app.guardarPronostico(usuario, p.id, 2, 1);

    app.confirmarResultado(p.id, 2, 1);
    expect(usuario.puntos).toBe(6);
  });

  test("confirmarResultado assigns diff points properly (3 pts)", () => {
    let app = new PencaApp();
    let usuario = app.crearUsuario("test@test.com", "Test");
    let futureDate = new Date(Date.now() + 100000).toISOString();
    let p = app.agregarPartido("A", "B", futureDate);

    app.guardarPronostico(usuario, p.id, 3, 1);
    app.confirmarResultado(p.id, 2, 0); // Both have diff 2
    expect(usuario.puntos).toBe(3);
  });

  test("confirmarResultado assigns winner points properly (1 pt)", () => {
    let app = new PencaApp();
    let usuario = app.crearUsuario("test@test.com", "Test");
    let futureDate = new Date(Date.now() + 100000).toISOString();
    let p = app.agregarPartido("A", "B", futureDate);

    app.guardarPronostico(usuario, p.id, 4, 0);
    app.confirmarResultado(p.id, 1, 0); // Different diff, different exact, but winner A matches
    expect(usuario.puntos).toBe(1);
  });

  test("obtenerRanking sorts users by points", () => {
    let app = new PencaApp();
    let u1 = app.crearUsuario("u1@test.com", "U1");
    let u2 = app.crearUsuario("u2@test.com", "U2");

    u1.sumarPuntos(10);
    u2.sumarPuntos(20);

    let ranking = app.obtenerRanking();
    expect(ranking[0]).toBe(u2);
    expect(ranking[1]).toBe(u1);
  });

  test("confirmarResultado applies rules multiplier", () => {
    let app = new PencaApp();
    let usuario = app.crearUsuario("test@test.com", "Test");
    let futureDate = new Date(Date.now() + 100000).toISOString();
    let p = app.agregarPartido("Uruguay", "Argentina", futureDate);

    let regla = new Regla(3, "equipo_especial", 1, null, "Uruguay");
    app.reglaList.agregarRegla(regla);

    app.guardarPronostico(usuario, p.id, 2, 1);
    app.confirmarResultado(p.id, 2, 1);

    expect(usuario.puntos).toBe(18);
  });

  test("calcularPuntos covers simulated empate outcome branch", () => {
    let app = new PencaApp();
    let usuario = app.crearUsuario("test@test.com", "Test");
    let futureDate = new Date(Date.now() + 100000).toISOString();
    let p = app.agregarPartido("A", "B", futureDate);

    app.guardarPronostico(usuario, p.id, 1, 1);

    p.golesEquipo1 = 2;
    p.golesEquipo2 = 1;
    p.obtenerGanador = () => "Empate";
    p.estado = "Próximo";

    app.confirmarResultado(p.id, 2, 1);
    expect(usuario.puntos).toBe(1);
  });

  test("confirmarResultado assigns visitor winner points (1 pt)", () => {
    let app = new PencaApp();
    let usuario = app.crearUsuario("test@test.com", "Test");
    let futureDate = new Date(Date.now() + 100000).toISOString();
    let p = app.agregarPartido("A", "B", futureDate);

    app.guardarPronostico(usuario, p.id, 0, 4);
    app.confirmarResultado(p.id, 0, 1);
    expect(usuario.puntos).toBe(1);
  });

  test("confirmarResultado returns 0 points when prediction is wrong", () => {
    let app = new PencaApp();
    let usuario = app.crearUsuario("test@test.com", "Test");
    let futureDate = new Date(Date.now() + 100000).toISOString();
    let p = app.agregarPartido("A", "B", futureDate);

    app.guardarPronostico(usuario, p.id, 2, 0); // Local win, diff 2
    app.confirmarResultado(p.id, 0, 3); // Visitor win, diff 3
    expect(usuario.puntos).toBe(0);
  });

  test("load with raw predictions", () => {
    let raw = {
      usuarios: [
        { nombre: "Test", id: "test@test.com", puntos: 0, permisos: false },
      ],
      partidos: [
        {
          id: 1,
          equipo1: "E1",
          equipo2: "E2",
          fecha: new Date().toISOString(),
          golesEquipo1: 0,
          golesEquipo2: 0,
          estado: "Próximo",
          grupo: "A",
        },
        {
          id: 2,
          equipo1: "E3",
          equipo2: "E4",
          fecha: new Date().toISOString(),
          golesEquipo1: 0,
          golesEquipo2: 0,
          estado: "Próximo", // no group -> falls back to "General"
        },
      ],
      pronosticos: [
        {
          id: 1,
          usuarioId: "test@test.com",
          partidoId: 1,
          goles1: 2,
          goles2: 1,
          puntosAsignados: true,
        },
        {
          id: 2,
          usuarioId: "test@test.com",
          partidoId: 2,
          goles1: 1,
          goles2: 1,
        }, // no puntosAsignados -> false
        {
          id: 3,
          usuarioId: "nonexistent@test.com",
          partidoId: 1,
          goles1: 1,
          goles2: 1,
        },
      ],
      reglas: [],
      session: null,
      nextPronosticoId: 4,
      nextPartidoId: 3,
    };
    store["penca_app_data"] = JSON.stringify(raw);
    let app = PencaApp.load();
    expect(app.pronosticoList.pronosticos.length).toBe(2);

    // Trigger save to test grupo "General" fallback branch during serialization
    app.save();
  });

  test("actualizarEstadosPartidos handles finished and future matches", () => {
    let app = new PencaApp();
    let p1 = app.agregarPartido(
      "A",
      "B",
      new Date(Date.now() + 100000).toISOString(),
    );
    let p2 = app.agregarPartido(
      "C",
      "D",
      new Date(Date.now() + 200000).toISOString(),
    );
    p2.estado = "Finalizado";

    app.actualizarEstadosPartidos();
    expect(p1.estado).toBe("Próximo");
    expect(p2.estado).toBe("Finalizado");

    p1.fecha = new Date(Date.now() - 100000);
    app.actualizarEstadosPartidos();
    expect(p1.estado).toBe("En Curso");
  });

  test("confirmarResultado error cases", () => {
    let app = new PencaApp();
    expect(() => app.confirmarResultado(999, 1, 1)).toThrow(
      "Partido no encontrado.",
    );

    let futureDate = new Date(Date.now() + 100000).toISOString();
    let p = app.agregarPartido("A", "B", futureDate);
    p.estado = "Finalizado";
    expect(() => app.confirmarResultado(p.id, 1, 1)).toThrow(
      "Este partido ya tiene resultado confirmado.",
    );

    p.estado = "Próximo";
    expect(() => app.confirmarResultado(p.id, -1, 1)).toThrow(
      "Ingresá goles válidos antes de confirmar.",
    );
  });

  test("obtenerPartidosFinalizados and hayPartidosFinalizados", () => {
    let app = new PencaApp();
    expect(app.hayPartidosFinalizados()).toBe(false);

    let futureDate = new Date(Date.now() + 100000).toISOString();
    let p = app.agregarPartido("A", "B", futureDate);
    p.estado = "Finalizado";

    expect(app.hayPartidosFinalizados()).toBe(true);
    expect(app.obtenerPartidosFinalizados()).toContain(p);
  });

  test("save falls back to General when group is not defined in map", () => {
    let app = new PencaApp();
    let p = new Partido("A", "B", new Date(Date.now() + 100000), 99);
    app.partidoList.agregarPartido(p);
    app.save();
    // Retrieve last save payload
    const setItemCalls = global.localStorage.setItem.mock.calls;
    const saved = JSON.parse(setItemCalls[setItemCalls.length - 1][1]);
    const savedPartido = saved.partidos.find((part) => part.id === 99);
    expect(savedPartido.grupo).toBe("General");
  });
});
