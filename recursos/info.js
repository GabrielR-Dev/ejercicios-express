const alumnos = [
    {
        id:1,
        nombre:"Gabriel",
        apellido: "Rolon",
        edad:29,
        curso:"Javascript",
        materiasAprobadas: ["HTML","CSS"]
    },
    {
        id:2,
        nombre:"Rocio",
        apellido: "Montenegro",
        edad:30,
        curso:"HTML",
        materiasAprobadas: ["CSS"]
    },
    {
        id:3,
        nombre:"Jose",
        apellido: "Lopez",
        edad:53,
        curso:"Typescript",
        materiasAprobadas: ["HTML","CSS","Javascript"]
    },
    {
        id:4,
        nombre:"Lucia",
        apellido: "Mino",
        edad:21,
        curso:"CSS",
        materiasAprobadas: []
    },
    {
        id:5,
        nombre:"Brenda",
        apellido: "Coronel",
        edad:29,
        curso:"Javascript",
        materiasAprobadas: ["HTML"]
    },
    {
        id:6,
        nombre:"Lautaro",
        apellido: "Nunez",
        edad:15,
        curso:"Typescript",
        materiasAprobadas: ["HTML","CSS"]
    },
];


//Objeto para ejercicio 4.2
const correlativas = [
    {
        materia: "Javascript",
        correlativas: ["HTML","CSS"]
    },
    {
        materia: "Typescript",
        correlativas: ["Javascript"]
    },
    {
        materia: "HTML",
        correlativas: []
    },
    {
        materia: "CSS",
        correlativas: ["HTML"]
    },
]

module.exports= {alumnos, correlativas}