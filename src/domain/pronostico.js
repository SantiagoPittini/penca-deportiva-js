class Pronostico {
  constructor(id, usuario, partido, goles1, goles2) {
    this.id = id;
    this.usuario = usuario;
    this.partido = partido;
    this.goles1 = goles1;
    this.goles2 = goles2;
  }

  cambiarPronostico(golesNuevos1, golesNuevos2) {
    this.goles1 = golesNuevos1;
    this.goles2 = golesNuevos2;
  }

  asginarPuntos(partido) {
    let multiplicador = 1;
    // eslint-disable-next-line no-undef
    const reglasQueAplican = buscarReglasAplica(partido);
    if (reglasQueAplican.length > 0) {
      reglasQueAplican.forEach(
        (regla) => (multiplicador = multiplicador * regla.multiplicador),
      );
    }
    if (
      this.partido.golesEquipo1 === this.goles1 &&
      this.partido.golesEquipo2 === this.goles2
    ) {
      this.usuario.sumarPuntos(6 * multiplicador);
    } else if (
      this.partido.obtenerDiferenciaGoles() ===
      Math.abs(this.goles1 - this.goles2)
    ) {
      this.usuario.sumarPuntos(3 * multiplicador);
    } else if (
      this.goles1 > this.goles2 &&
      partido.obtenerGanador == partido.equipo1
    ) {
      this.usuario.sumarPuntos(1 * multiplicador);
    } else if (
      this.goles1 < this.goles2 &&
      partido.obtenerGanador == partido.equipo2
    ) {
      this.usuario.sumarPuntos(1 * multiplicador);
    }
  }
}

export default Pronostico;
