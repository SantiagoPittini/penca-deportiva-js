import Pronostico from "./pronostico.js";

class PronosticoList {
  constructor() {
    this.pronosticos = [];
  }

  agregarPronostico(pronostico) {
    if (!(pronostico instanceof Pronostico)) {
      throw new Error(
        "El objeto a agregar debe de ser una instancia de la clase Pronostico",
      );
    }
    this.pronosticos.push(pronostico);
  }

  buscarPorUsuario(usuario) {
    return this.pronosticos.filter((pronostico) => {
      return pronostico.usuario?.id === usuario?.id;
    });
  }

  buscarPorPartido(partido) {
    return this.pronosticos.filter(
      (pronostico) => pronostico.partido === partido,
    );
  }

  buscarPorUsuarioYPartido(usuario, partido) {
    return this.pronosticos.find(
      (pronostico) =>
        pronostico.usuario?.id === usuario?.id &&
        pronostico.partido?.id === partido?.id,
    );
  }
}

export default PronosticoList;
