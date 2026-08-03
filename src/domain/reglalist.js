import Regla from "./regla.js";

class ReglaList {
  constructor() {
    this.reglas = [];
  }

  agregarRegla(regla) {
    if (!(regla instanceof Regla)) {
      throw new Error(
        "El objeto a agregar debe de ser una instancia de la clase Regla",
      );
    }
    this.reglas.push(regla);
  }

  buscarReglaId(idRegla) {
    return this.reglas.find((regla) => regla.id === idRegla);
  }

  buscarReglasAplica(partido) {
    return this.reglas.filter((regla) => regla.aplica(partido));
  }
}

export default ReglaList;
