class Usuario{
    constructor(nombre, id, puntos = 0, permisos ){
        this.nombre = nombre;
        this.id = id;
        this.puntos = puntos;
        this.permisos = permisos;
    }

    esAdmin(){
        return this.permisos;
    }

    sumarPuntos(puntosNuevos){
        this.puntos = this.puntos + puntosNuevos;
    }

    actualizarPermisos(nuevoPermiso){
        this.permisos = nuevoPermiso;
    }
    
}