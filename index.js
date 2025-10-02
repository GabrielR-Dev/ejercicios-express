const express = require("express");
const HOST = "127.0.0.1";
const PORT = 3005;

//Ejercicio 2
const { alumnos, correlativas } = require("./recursos/info")
let alumnosJson = JSON.stringify(alumnos)
//console.log(alumnosJson);
const app = express();

//Ejercicio 1
app.listen(PORT, HOST, () => {
    console.log("Servidor corriendo en http://" + HOST + ":" + PORT);
})


//Ejercicio 3
app.get("/", (req, res) => {
    res.setHeader("Content-Type", "text/html");
    res.send("<h1 style='color: red;' >Hola Mundo </h1>");
})

//Ejercicio 4.1

const { cuentas } = require("./recursos/banca")

//En las siguientes variables puedes poner el usuario que inicio secion en el banco y el monto a transferir
let nombre = "Jorge";
let montoATransferir = 4000;

let usuario = cuentas.find(cuenta => cuenta.titular == nombre);

const validarSaldo = (usuario) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            usuario.dinero != 0 ? resolve("tu saldo en la cuenta es: " + usuario.dinero) : reject("No tienes saldo en tu cuenta")
        }, 5000)
    });
}
const transferir = (dineroEnCuenta, montoATransferir) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Quieres transferir: " + montoATransferir)
        }, 2000)
        setTimeout(() => {
            dineroEnCuenta > montoATransferir ? resolve("Transferencia realizada") : reject("No tienes saldo para transferir")
        }, 7000)
    })
}

/* Borrar comentarios de esto para ejecutar actu¿ividad 4
validarSaldo(usuario, montoATransferir)
    .then(res => {
        console.log(res);
        return transferir(usuario.dinero, montoATransferir);
    })
    .then(res => {
        usuario.dinero = usuario.dinero - montoATransferir;
        console.log("Transferencia realizada..");
        //console.log("Tu saldo es de: "+ usuario.dinero);
    })
    .catch((err) => {
        console.log(err);
    })
    .finally(() => {
        console.log("Tu saldo es de: " + usuario.dinero);
    })
 */


/* Ejercicio 4.2
2) Se desea generar un método para realizar una inscripción a una materia y un
método para validar si tiene las correlativas aprobadas
a) El método de para realizar una inscripción no se debe realizar hasta no validar si
tiene las correlativas aprobadas
b) Simular retardos en los métodos de validar correlativas y realizar inscripción de 2
segundos y 5 segundos respectivamente.
c) En cualquiera de los dos casos se debe ejecutar un log en consola que informe
que se finalizó la operación.
d) Ejecutar las promesas y definir como se debe comportar en cada caso
(resuelto/rechazado) */

//console.log(correlativas)



let buscarAlumno = "Rolon" //Apellido del Alumno que se va a inscribir
let alumno = alumnos.find(a => a.apellido == buscarAlumno); // Buscamos si el alumno existe

validarCorrelativas = () => {
    return new Promise((resolve, reject) => {
        let correlat = correlativas.find(m => alumno.curso == m.materia)
        //console.log(correlat)
        setTimeout(() => {
            correlat.correlativas.filter((materia) => {
                alumno.materiasAprobadas.includes(materia) ? resolve("Puede inscribirse") : reject("No puede inscribirse")
            })

        }, 4000)
    })
}

inscribirse = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Inscripcion Realizada con exito")
        }, 4000)
    })
}

/*
validarCorrelativas()
    .then((res) => {
        console.log(res)
        return inscribirse()
    })
    .then((res)=>{
        console.log(res)
    })
    .catch((err) => {
        console.log(err)
    })
*/

/* Ejercicios 4.3
3) Se desea generar un método para realizar venta, validar stock y generar etiqueta
de envío.
a) El método de para realizar venta no se debe ejecutar hasta no validar si hay stock
suficiente.
b) El método generar etiqueta solo se debe ejecutar si se realizó la venta
correctamente.
c) Simular retardos en los métodos de validar correlativas y realizar inscripción de 2
segundos y 1 segundos y 4 segundos respectivamente.
d) En cualquiera de los casos se debe ejecutar un log en consola que informe que se
finalizó la operación.
e) Ejecutar las promesas y definir como se debe comportar en cada caso
(resuelto/rechazado) */

let producto = {
    nombre: "Smart TV 55 Pulgadas",
    stock: 10,
    precio: 58000
}

realizarVenta = ((producto) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Venta realizada")
        }, 2000)
    })
})

validarStock = ((stock,) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            stock > 0 ? resolve("Hay stock") : reject("No hay stock")
        }, 1000)
    })
})
generarTicket = (() => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Ticket generado")
        }, 4000)
    })
})


validarStock(producto.stock)
    .then((res) => {
        console.log(res)

        return realizarVenta(producto)
    })
    .then((res) => {
        console.log(res)
        return generarTicket()
    })
    .then((res) => {
        console.log(res)
    }
    )
    .catch((err) => {
        console.log(err)
    })
    .finally(() => {
        console.log("Operacion finalizada")
    })



//Ejercicio 5
