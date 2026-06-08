class Regla {
    
    constructor(multiplicador, tipo, id, diferencia = null, equipo = null){
        if (tipo !== 'diferencia_goles' && tipo !== 'equipo_especial'){
            throw new Error("Tipo de regla no válido. Debe de ser 'diferencia_goles' o 'equipo_especial'");
        }
        else if( tipo == 'diferencia_goles' && diferencia == null ){
            throw new Error("Debes ingresar la diferencia de goles para la regla especial")
        }
        else if( tipo == 'equipo_especial' && diferencia == null ){
            throw new Error("Debes ingresar el equipo para la regla especial")
        }
        this.tipo = tipo;
        this.multiplicador = multiplicador;
        this.diferencia = diferencia;
        this.equipo = equipo;
    }

    aplica(partido){
        if( this.tipo == "diferencia_goles"){
            if(obtenerDiferenciaGoles(partido) >= this.diferencia ){
                return true;
            }
            else{
                return false;
            }
        }
        if(this.tipo == "equipo_especial"){
            if( partido.equipo1 == this.equipo ){
                return true;
            }
            else{
                return partido.equipo2 == this.equipo;
            }
        }
    }
}