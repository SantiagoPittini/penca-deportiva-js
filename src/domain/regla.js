class Regla {
    
    constructor(multiplicador, tipo, id, diferencia = null, equipo = null, puntos){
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
        this.puntos = puntos;
    }

    
}