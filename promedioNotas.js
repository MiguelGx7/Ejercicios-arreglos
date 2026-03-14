function promedioEstudiantes(estudiantes){

    estudiantes.forEach(function(estudiante){
        let suma = 0;
        estudiante.notas.forEach(function(nota){
            suma = suma + nota;
        });
        let promedio = suma / estudiante.notas.length;
        console.log(estudiante.nombre + " - " + promedio);
    });
}

let estudiantes = [
{nombre:"Ana", notas:[4,5,3]},
{nombre:"Luis", notas:[3,2,4]}
];
promedioEstudiantes(estudiantes);