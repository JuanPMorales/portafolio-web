// datos fijos
const nombre = "Juan Pablo Morales Salazar";
const rol = "Estudiante y desarrollador web";
const ciudad = "Caldas, Antioquia";
const aniosPractica = 1;
const correo = "j.5.2.0.p.1.3.m@gmail.com";
const github = "https://github.com/JuanPMorales";


// datos que pueden cambiar
let disponible = true;
let frase = "Me apasiona el desarrollo web y aprender nuevas tecnologías.";


const sitioWeb = null;

console.log(`
Tipos de datos

    Nombre: ${typeof nombre}
    rol: ${typeof rol}
    ciudad: ${typeof ciudad}
    años de practica: ${typeof aniosPractica}
    correo: ${typeof correo}
    github: ${typeof github}
    Disponible para trabajo: ${typeof disponible}
    Mi frase: ${typeof frase}
    sitio web: ${typeof sitioWeb} - Por un error histórico de 1995 en la primera implementación del lenguaje que no se ha 
                        corregido para no romper código antiguo. 
                Sin embargo, null representa intencionalmente la ausencia de un valor.
    `);


// Tarjeta profesional 
console.log(`
Perfil profesional.

    Nombre: ${nombre}
    rol: ${rol}
    ciudad: ${ciudad}
    años de practica: ${aniosPractica}
    correo: ${correo}
    github: ${github}
    Disponible para trabajo: ${disponible ? "Si" : "No"}
    sitio web: ${sitioWeb || "No disponible"}
    

----- Mi frase -----
${frase}
    `);