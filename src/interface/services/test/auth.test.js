import { expect, test, describe, jest } from "@jest/globals";
import { AuthService } from "../auth.js";

describe("AuthService tests", () => {
  test("restoreSession returns true if user is logged in", () => {
    let mockApp = {
      getUsuarioActual: jest.fn(() => ({ id: "test@test.com" })),
    };
    let auth = new AuthService(mockApp);
    expect(auth.restoreSession()).toBe(true);
  });

  test("restoreSession returns false if user is not logged in", () => {
    let mockApp = {
      getUsuarioActual: jest.fn(() => null),
    };
    let auth = new AuthService(mockApp);
    expect(auth.restoreSession()).toBe(false);
  });

  test("login throws error on invalid email", () => {
    let auth = new AuthService({});
    expect(() => auth.login("")).toThrow("Ingresá un email válido.");
    expect(() => auth.login("invalid")).toThrow("Ingresá un email válido.");
  });

  test("login with existing user sets session", () => {
    let mockUser = { id: "test@test.com" };
    let mockApp = {
      usuarioList: { buscarUsuarioId: jest.fn(() => mockUser) },
      setSession: jest.fn(),
      save: jest.fn(),
    };
    let auth = new AuthService(mockApp);

    let res = auth.login("test@test.com");
    expect(res).toBe(mockUser);
    expect(mockApp.setSession).toHaveBeenCalledWith(mockUser);
    expect(mockApp.save).toHaveBeenCalled();
  });

  test("login with new user creates and sets session", () => {
    let mockUser = { id: "new@test.com", nombre: "New" };
    let mockApp = {
      usuarioList: { buscarUsuarioId: jest.fn(() => null) },
      crearUsuario: jest.fn(() => mockUser),
      setSession: jest.fn(),
      save: jest.fn(),
    };
    let auth = new AuthService(mockApp);

    let res = auth.login("new@test.com");
    expect(res).toBe(mockUser);
    expect(mockApp.crearUsuario).toHaveBeenCalledWith("new@test.com", "New");
    expect(mockApp.setSession).toHaveBeenCalledWith(mockUser);
    expect(mockApp.save).toHaveBeenCalled();
  });

  test("register throws error on invalid email", () => {
    let auth = new AuthService({});
    expect(() => auth.register("")).toThrow("Ingresá un email válido.");
    expect(() => auth.register("invalid", "Name")).toThrow(
      "Ingresá un email válido.",
    );
  });

  test("register throws error if user exists", () => {
    let mockApp = {
      usuarioList: {
        buscarUsuarioId: jest.fn(() => ({ id: "exists@test.com" })),
      },
    };
    let auth = new AuthService(mockApp);
    expect(() => auth.register("exists@test.com", "Name")).toThrow(
      "Ya existe una cuenta con ese email. Usá Entrar.",
    );
  });

  test("register creates new user and sets session", () => {
    let mockUser = { id: "new@test.com", nombre: "Custom Name" };
    let mockApp = {
      usuarioList: { buscarUsuarioId: jest.fn(() => null) },
      crearUsuario: jest.fn(() => mockUser),
      setSession: jest.fn(),
      save: jest.fn(),
    };
    let auth = new AuthService(mockApp);

    let res = auth.register("new@test.com", "Custom Name");
    expect(res).toBe(mockUser);
    expect(mockApp.crearUsuario).toHaveBeenCalledWith(
      "new@test.com",
      "Custom Name",
    );
    expect(mockApp.setSession).toHaveBeenCalledWith(mockUser);
    expect(mockApp.save).toHaveBeenCalled();
  });

  test("logout clears session", () => {
    let mockApp = { clearSession: jest.fn() };
    let auth = new AuthService(mockApp);
    auth.logout();
    expect(mockApp.clearSession).toHaveBeenCalled();
  });

  test("esAdmin returns true if usuario esAdmin is true", () => {
    let auth = new AuthService({});
    let usuario = { esAdmin: () => true, id: "user@test.com" };
    expect(auth.esAdmin(usuario)).toBe(true);
  });

  test("esAdmin returns true if email is admin email", () => {
    let auth = new AuthService({});
    let usuario = { esAdmin: () => false, id: "admin@penca.app" };
    expect(auth.esAdmin(usuario)).toBe(true);
  });

  test("esAdmin returns false if neither", () => {
    let auth = new AuthService({});
    let usuario = { esAdmin: () => false, id: "user@test.com" };
    expect(auth.esAdmin(usuario)).toBe(false);
  });

  test("register without name defaults name from email", () => {
    let mockUser = { id: "new@test.com", nombre: "New" };
    let mockApp = {
      usuarioList: { buscarUsuarioId: jest.fn(() => null) },
      crearUsuario: jest.fn(() => mockUser),
      setSession: jest.fn(),
      save: jest.fn(),
    };
    let auth = new AuthService(mockApp);

    let res = auth.register("new@test.com");
    expect(res).toBe(mockUser);
    expect(mockApp.crearUsuario).toHaveBeenCalledWith("new@test.com", "New");
  });
});
