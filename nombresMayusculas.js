function nombresMayusculas(personas){
    
    let resultado = personas.map(function(persona){
        return { nombre: persona.nombre.toUpperCase() };
    });
    return resultado;
}

let personas = [
{nombre:"ana"},
{nombre:"luis"},
{nombre:"carlos"}
];
console.log(nombresMayusculas(personas));