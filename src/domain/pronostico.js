class Pronostico {
    constructor( id, usuario, partido, goles1, goles2){
        this.id = id;
        this.usuario= usuario;
        this.partido = partido;
        this.goles1 = goles1;
        this.goles2 = goles2;
    }
    
    cambiarPronostico(golesNuevos1,golesNuevos2){
        this.goles1 = golesNuevos1;
        this.goles2 = golesNuevos2;
    }
    
}