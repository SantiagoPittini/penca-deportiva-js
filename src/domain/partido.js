class Partido{
    constructor( equipo1, equipo2, fecha, id, golesEquipo1=0, golesEquipo2=0 ){
        this.equipo1 = equipo1;
        this.fecha = fecha;
        this.id = id;
        this.equipo2 = equipo2;
        this.golesEquipo1 = golesEquipo1;
        this.golesEquipo2 = golesEquipo2;
        this.estado = "Próximo"
    }
    obtenerDifereniaGoles(){
        if(this.estado != "Finalizado"){
            throw new Error("El partido no ha finalizado");
        }
        else{
            let diferencia = this.golesEquipo1 - this.golesEquipo2 
            if(diferencia >= 0){
                return diferencia;
            }
            else{
                return diferencia * -1;
            }
        }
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
    obtenerGanador(){
        if(this.estado != "Finalizado"){
            return "El partido aún no se ha jugado"
        }
        else if(this.golesEquipo1 < this.golesEquipo2 ){
            return this.equipo2;
        }
        else if(this.golesEquipo2 < this.golesEquipo1 ){
            return this.equipo1;
        }
        else{
            return "Empate"
        }
    }
}