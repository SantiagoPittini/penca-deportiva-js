import Partido from "./partido.js";

class PartidoList {
  constructor() {
    this.partidos = [];
  }

  agregarPartido(partido) {
    if (!(partido instanceof Partido)) {
      throw new Error(
        "El objeto a agregar debe de ser una instancia de la clase Partido",
      );
    }
    this.partidos.push(partido);
  }

  obtenerTodos() {
    return this.partidos;
  }

  buscarPartidoId(idPartido) {
    return this.partidos.find((partido) => partido.id === idPartido);
  }
}

export default PartidoList;
