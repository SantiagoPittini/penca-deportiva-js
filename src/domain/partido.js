class partido{
    constructor( equipo1, equipo2, golesEquipo1=0, golesEquipo2=0 ){
        this.equipo1 = equipo1;
        this.equipo2 = equipo2;
        this.golesEquipo1 = golesEquipo1;
        this.golesEquipo2 = golesEquipo2;
        this.estado = "Próximo"
    }
    registrarResultado(goles1, goles2){
        if(goles1 < 0 || goles2 < 0){
            throw new Error("Los goles no pueden ser negativos"); 
        }
        else{
            this.golesEquipo1 = goles1;
            this.golesEquipo2 = goles2;
            this.estado = "Finalizado"
        }
    }
}