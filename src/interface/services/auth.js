import { esAdminEmail, nombreDesdeEmail } from "./pencaApp.js";

export class AuthService {
  constructor(app) {
    this.app = app;
  }

  restoreSession() {
    return Boolean(this.app.getUsuarioActual());
  }

  login(email) {
    const id = email.trim().toLowerCase();
    if (!id || !id.includes("@")) {
      throw new Error("Ingresá un email válido.");
    }

    let usuario = this.app.usuarioList.buscarUsuarioId(id);
    if (!usuario) {
      usuario = this.app.crearUsuario(id, nombreDesdeEmail(id));
    }

    this.app.setSession(usuario);
    this.app.save();
    return usuario;
  }

  register(email, nombre) {
    const id = email.trim().toLowerCase();
    if (!id || !id.includes("@")) {
      throw new Error("Ingresá un email válido.");
    }

    if (this.app.usuarioList.buscarUsuarioId(id)) {
      throw new Error("Ya existe una cuenta con ese email. Usá Entrar.");
    }

    const nombreFinal = nombre?.trim() || nombreDesdeEmail(id);
    const usuario = this.app.crearUsuario(id, nombreFinal);
    this.app.setSession(usuario);
    this.app.save();
    return usuario;
  }

  logout() {
    this.app.clearSession();
  }

  esAdmin(usuario) {
    return usuario?.esAdmin() || esAdminEmail(usuario?.id);
  }
}
