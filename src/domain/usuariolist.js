import Usuario from "./usuario.js";

class UsuarioList {
  constructor() {
    this.usuarios = [];
  }

  agregarUsuario(usuario) {
    if (!(usuario instanceof Usuario)) {
      throw new Error(
        "El objeto a agregar debe de ser una instancia de la clase Usuario",
      );
    }
    this.usuarios.push(usuario);
  }

  buscarUsuarioId(idUsuario) {
    return this.usuarios.find((usuario) => usuario.id === idUsuario);
  }
}

export default UsuarioList;
