import { expect, test, describe } from "@jest/globals";
import Usuario from "../usuario.js";

describe("Usuario class tests", () => {
  test("Create a valid usuario", () => {
    let usuario = new Usuario("Test", "test@test.com", 10, true);
    expect(usuario.nombre).toBe("Test");
    expect(usuario.id).toBe("test@test.com");
    expect(usuario.puntos).toBe(10);
    expect(usuario.permisos).toBe(true);
  });

  test("Create a valid usuario with default puntos", () => {
    let usuario = new Usuario("Test", "test@test.com", undefined, false);
    expect(usuario.puntos).toBe(0);
    expect(usuario.permisos).toBe(false);
  });

  test("esAdmin returns the correct permisos", () => {
    let admin = new Usuario("Admin", "admin@test.com", 0, true);
    let user = new Usuario("User", "user@test.com", 0, false);

    expect(admin.esAdmin()).toBe(true);
    expect(user.esAdmin()).toBe(false);
  });

  test("sumarPuntos adds points to existing puntos", () => {
    let usuario = new Usuario("Test", "test@test.com", 10, false);
    usuario.sumarPuntos(5);
    expect(usuario.puntos).toBe(15);
  });

  test("actualizarPermisos changes the permisos", () => {
    let usuario = new Usuario("Test", "test@test.com", 0, false);
    usuario.actualizarPermisos(true);
    expect(usuario.permisos).toBe(true);

    usuario.actualizarPermisos(false);
    expect(usuario.permisos).toBe(false);
  });
});
