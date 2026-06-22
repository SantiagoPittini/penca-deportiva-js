import Partido from "../../domain/partido.js";
import PartidoList from "../../domain/partidolist.js";
import Usuario from "../../domain/usuario.js";
import UsuarioList from "../../domain/usuariolist.js";
import Pronostico from "../../domain/pronostico.js";
import PronosticoList from "../../domain/pronosticolist.js";
import reglalist from "../../domain/reglalist.js";
import { loadRawData, saveRawData } from "./storage.js";

const ADMIN_EMAIL = "admin@penca.app";

function nombreDesdeEmail(email) {
  const local = email.split("@")[0];
  return local.charAt(0).toUpperCase() + local.slice(1).replace(/[._-]/g, " ");
}

function esAdminEmail(email) {
  return email.toLowerCase() === ADMIN_EMAIL;
}

function crearDatosIniciales() {
  const ahora = Date.now();
  const enDosDias = new Date(ahora + 2 * 24 * 60 * 60 * 1000).toISOString();
  const enTresDias = new Date(ahora + 3 * 24 * 60 * 60 * 1000).toISOString();
  const ayer = new Date(ahora - 24 * 60 * 60 * 1000).toISOString();

  return {
    usuarios: [
      {
        nombre: "Admin",
        id: ADMIN_EMAIL,
        puntos: 0,
        permisos: true,
      },
      {
        nombre: "María G.",
        id: "maria@penca.app",
        puntos: 38,
        permisos: false,
      },
      {
        nombre: "Carlos R.",
        id: "carlos@penca.app",
        puntos: 35,
        permisos: false,
      },
      { nombre: "Ana L.", id: "ana@penca.app", puntos: 31, permisos: false },
    ],
    partidos: [
      {
        id: 1,
        equipo1: "Equipo A",
        equipo2: "Equipo B",
        fecha: enDosDias,
        golesEquipo1: 0,
        golesEquipo2: 0,
        estado: "Próximo",
        grupo: "Grupo A",
      },
      {
        id: 2,
        equipo1: "Equipo C",
        equipo2: "Equipo D",
        fecha: ayer,
        golesEquipo1: 2,
        golesEquipo2: 1,
        estado: "Finalizado",
        grupo: "Grupo A",
      },
      {
        id: 3,
        equipo1: "Equipo E",
        equipo2: "Equipo F",
        fecha: enTresDias,
        golesEquipo1: 0,
        golesEquipo2: 0,
        estado: "Próximo",
        grupo: "Grupo B",
      },
      {
        id: 4,
        equipo1: "ARG",
        equipo2: "FRA",
        fecha: enDosDias,
        golesEquipo1: 0,
        golesEquipo2: 0,
        estado: "Próximo",
        grupo: "Grupo A",
      },
      {
        id: 5,
        equipo1: "BRA",
        equipo2: "GER",
        fecha: enTresDias,
        golesEquipo1: 0,
        golesEquipo2: 0,
        estado: "Próximo",
        grupo: "Grupo B",
      },
      {
        id: 6,
        equipo1: "SPA",
        equipo2: "ITA",
        fecha: enTresDias,
        golesEquipo1: 0,
        golesEquipo2: 0,
        estado: "Próximo",
        grupo: "Grupo C",
      },
      {
        id: 7,
        equipo1: "URU",
        equipo2: "POR",
        fecha: enTresDias,
        golesEquipo1: 0,
        golesEquipo2: 0,
        estado: "Próximo",
        grupo: "Grupo D",
      },
    ],
    pronosticos: [],
    reglas: [],
    session: null,
    nextPronosticoId: 1,
    nextPartidoId: 8,
  };
}

function calcularPuntos(pronostico, partido, reglas) {
  let multiplicador = 1;
  const reglasQueAplican = reglas.buscarReglasAplica(partido);
  reglasQueAplican.forEach((regla) => {
    multiplicador *= regla.multiplicador;
  });

  const { golesEquipo1: g1, golesEquipo2: g2 } = partido;
  const { goles1: p1, goles2: p2 } = pronostico;

  if (g1 === p1 && g2 === p2) {
    return 6 * multiplicador;
  }

  if (Math.abs(g1 - g2) === Math.abs(p1 - p2)) {
    return 3 * multiplicador;
  }

  const ganador = partido.obtenerGanador();
  if (ganador === "Empate" && p1 === p2) {
    return 1 * multiplicador;
  }
  if (p1 > p2 && ganador === partido.equipo1) {
    return 1 * multiplicador;
  }
  if (p1 < p2 && ganador === partido.equipo2) {
    return 1 * multiplicador;
  }

  return 0;
}

export class PencaApp {
  constructor() {
    this.usuarioList = new UsuarioList();
    this.partidoList = new PartidoList();
    this.pronosticoList = new PronosticoList();
    this.reglaList = new reglalist();
    this.session = null;
    this.nextPronosticoId = 1;
    this.nextPartidoId = 1;
    this.partidoGrupos = new Map();
  }

  static load() {
    const app = new PencaApp();
    const raw = loadRawData();

    if (!raw) {
      app.hidratar(crearDatosIniciales());
      app.save();
      return app;
    }

    app.hidratar(raw);
    app.actualizarEstadosPartidos();
    return app;
  }

  hidratar(raw) {
    raw.usuarios.forEach((u) => {
      this.usuarioList.agregarUsuario(
        new Usuario(u.nombre, u.id, u.puntos, u.permisos),
      );
    });

    raw.partidos.forEach((p) => {
      const partido = new Partido(
        p.equipo1,
        p.equipo2,
        new Date(p.fecha),
        p.id,
        p.golesEquipo1,
        p.golesEquipo2,
      );
      partido.estado = p.estado;
      this.partidoList.agregarPartido(partido);
      this.partidoGrupos.set(p.id, p.grupo || "General");
      this.nextPartidoId = Math.max(this.nextPartidoId, p.id + 1);
    });

    raw.pronosticos.forEach((pr) => {
      const usuario = this.usuarioList.buscarUsuarioId(pr.usuarioId);
      const partido = this.partidoList.buscarPartidoId(pr.partidoId);
      if (!usuario || !partido) {
        return;
      }
      const pronostico = new Pronostico(
        pr.id,
        usuario,
        partido,
        pr.goles1,
        pr.goles2,
      );
      pronostico.puntosAsignados = pr.puntosAsignados || false;
      this.pronosticoList.agregarPronostico(pronostico);
      this.nextPronosticoId = Math.max(this.nextPronosticoId, pr.id + 1);
    });

    this.session = raw.session;
    this.nextPronosticoId = raw.nextPronosticoId || this.nextPronosticoId;
    this.nextPartidoId = raw.nextPartidoId || this.nextPartidoId;
  }

  save() {
    saveRawData({
      usuarios: this.usuarioList.usuarios.map((u) => ({
        nombre: u.nombre,
        id: u.id,
        puntos: u.puntos,
        permisos: u.permisos,
      })),
      partidos: this.partidoList.partidos.map((p) => ({
        id: p.id,
        equipo1: p.equipo1,
        equipo2: p.equipo2,
        fecha: new Date(p.fecha).toISOString(),
        golesEquipo1: p.golesEquipo1,
        golesEquipo2: p.golesEquipo2,
        estado: p.estado,
        grupo: this.partidoGrupos.get(p.id) || "General",
      })),
      pronosticos: this.pronosticoList.pronosticos.map((pr) => ({
        id: pr.id,
        usuarioId: pr.usuario.id,
        partidoId: pr.partido.id,
        goles1: pr.goles1,
        goles2: pr.goles2,
        puntosAsignados: pr.puntosAsignados || false,
      })),
      reglas: [],
      session: this.session,
      nextPronosticoId: this.nextPronosticoId,
      nextPartidoId: this.nextPartidoId,
    });
  }

  getUsuarioActual() {
    if (!this.session?.userId) {
      return null;
    }
    return this.usuarioList.buscarUsuarioId(this.session.userId);
  }

  setSession(usuario) {
    this.session = { userId: usuario.id };
  }

  clearSession() {
    this.session = null;
    this.save();
  }

  crearUsuario(email, nombre) {
    const id = email.toLowerCase();
    const usuario = new Usuario(
      nombre || nombreDesdeEmail(id),
      id,
      0,
      esAdminEmail(id),
    );
    this.usuarioList.agregarUsuario(usuario);
    this.save();
    return usuario;
  }

  actualizarEstadosPartidos() {
    const ahora = new Date();
    this.partidoList.partidos.forEach((partido) => {
      if (partido.estado === "Finalizado") {
        return;
      }
      const fechaPartido = new Date(partido.fecha);
      if (fechaPartido <= ahora) {
        partido.estado = "En Curso";
      } else {
        partido.estado = "Próximo";
      }
    });
  }

  partidoEstaAbierto(partido) {
    return partido.estado === "Próximo";
  }

  guardarPronostico(usuario, partidoId, goles1, goles2) {
    const partido = this.partidoList.buscarPartidoId(partidoId);
    if (!partido || !this.partidoEstaAbierto(partido)) {
      throw new Error(
        !partido
          ? "Partido no encontrado."
          : "No se puede modificar el pronóstico de un partido en curso o finalizado.",
      );
    }

    if (
      Number.isNaN(goles1) ||
      Number.isNaN(goles2) ||
      goles1 < 0 ||
      goles2 < 0
    ) {
      throw new Error("Ingresá un marcador válido (números enteros ≥ 0).");
    }

    const existente = this.pronosticoList.buscarPorUsuarioYPartido(
      usuario,
      partido,
    );
    if (existente) {
      existente.cambiarPronostico(goles1, goles2);
      this.save();
      return existente;
    }

    const pronostico = new Pronostico(
      this.nextPronosticoId++,
      usuario,
      partido,
      goles1,
      goles2,
    );
    this.pronosticoList.agregarPronostico(pronostico);
    this.save();
    return pronostico;
  }

  confirmarResultado(partidoId, goles1, goles2) {
    const partido = this.partidoList.buscarPartidoId(partidoId);
    if (!partido) {
      throw new Error("Partido no encontrado.");
    }
    if (partido.estado === "Finalizado") {
      throw new Error("Este partido ya tiene resultado confirmado.");
    }

    if (
      Number.isNaN(goles1) ||
      Number.isNaN(goles2) ||
      goles1 < 0 ||
      goles2 < 0
    ) {
      throw new Error("Ingresá goles válidos antes de confirmar.");
    }

    partido.registrarResultado(goles1, goles2);

    this.pronosticoList.pronosticos
      .filter((pr) => pr.partido.id === partidoId && !pr.puntosAsignados)
      .forEach((pronostico) => {
        const puntos = calcularPuntos(pronostico, partido, this.reglaList);
        pronostico.usuario.sumarPuntos(puntos);
        pronostico.puntosAsignados = true;
      });

    this.save();
  }

  agregarPartido(equipoLocal, equipoVisitante, fechaIso, grupo = "General") {
    if (
      equipoLocal.trim().toLowerCase() === equipoVisitante.trim().toLowerCase()
    ) {
      throw new Error("El equipo local y visitante deben ser distintos.");
    }

    const fecha = new Date(fechaIso);
    if (fecha <= new Date()) {
      throw new Error(
        "La fecha del partido debe ser posterior al momento actual.",
      );
    }

    const id = this.nextPartidoId++;
    const partido = new Partido(
      equipoLocal.trim(),
      equipoVisitante.trim(),
      fecha,
      id,
    );
    this.partidoList.agregarPartido(partido);
    this.partidoGrupos.set(id, grupo);
    this.save();
    return partido;
  }

  obtenerRanking() {
    return [...this.usuarioList.usuarios].sort((a, b) => b.puntos - a.puntos);
  }

  obtenerPartidosFinalizados() {
    return this.partidoList.partidos.filter((p) => p.estado === "Finalizado");
  }

  hayPartidosFinalizados() {
    return this.obtenerPartidosFinalizados().length > 0;
  }
}

export { ADMIN_EMAIL, nombreDesdeEmail, esAdminEmail };
