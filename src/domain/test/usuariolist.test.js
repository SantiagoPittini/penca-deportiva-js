import { expect, test, describe } from "@jest/globals";
import Usuario from "../usuario.js";
import UsuarioList from "../usuariolist.js";

describe("UsuarioList class tests", () => {
  test("Create an empty list", () => {
    let list = new UsuarioList();
    expect(list.usuarios.length).toBe(0);
  });

  test("agregarUsuario adds a valid Usuario instance", () => {
    let list = new UsuarioList();
    let usuario = new Usuario("Test", "test@test.com");
    list.agregarUsuario(usuario);
    expect(list.usuarios.length).toBe(1);
    expect(list.usuarios[0]).toBe(usuario);
  });

  test("agregarUsuario throws error for invalid object", () => {
    let list = new UsuarioList();
    expect(() => list.agregarUsuario({})).toThrow(
      "El objeto a agregar debe de ser una instancia de la clase Usuario",
    );
  });

  test("buscarUsuarioId returns the correct usuario by id", () => {
    let list = new UsuarioList();
    let u1 = new Usuario("Test 1", "test1@test.com");
    let u2 = new Usuario("Test 2", "test2@test.com");

    list.agregarUsuario(u1);
    list.agregarUsuario(u2);

    expect(list.buscarUsuarioId("test1@test.com")).toBe(u1);
    expect(list.buscarUsuarioId("test2@test.com")).toBe(u2);
    expect(list.buscarUsuarioId("test3@test.com")).toBeUndefined();
  });
});
