function mejorJugador(jugadores){

    let mayorPuntaje = 0;
    let nombreMejor = "";
    jugadores.forEach(function(jugador){
        let total = 0;
        jugador.puntos.forEach(function(punto){
            total = total + punto;
        });

        if(total > mayorPuntaje){
            mayorPuntaje = total;
            nombreMejor = jugador.nombre;
        }
    });
    console.log(nombreMejor + " - " + mayorPuntaje);
}

let jugadores = [
{nombre:"Carlos", puntos:[10,20,30]},
{nombre:"Maria", puntos:[15,25,10]}
];
mejorJugador(jugadores);