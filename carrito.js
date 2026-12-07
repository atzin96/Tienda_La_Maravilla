/* =====================================
   CARRITO DE COMPRAS
===================================== */

/*
 Recupera el carrito guardado.
 Si no existe ninguno crea un arreglo vacío.
*/
let carrito =
    JSON.parse(
        localStorage.getItem("carrito")
    ) || [];


/* =====================================
   AGREGAR PRODUCTOS AL CARRITO
===================================== */

function agregarCarrito(nombre, precio) {

    // Agrega un nuevo producto
    carrito.push({

        nombre: nombre,

        precio: precio
    });

    // Guarda el carrito en el navegador
    localStorage.setItem(
        "carrito",
        JSON.stringify(carrito)
    );

    alert(
        nombre +
        " agregado al carrito"
    );
}


/* =====================================
   ABRIR CARRITO
===================================== */

function abrirCarrito() {

    actualizarCarrito();

    document.getElementById(
        "modalCarrito"
    ).style.display = "flex";
}


/* =====================================
   CERRAR CARRITO
===================================== */

function cerrarCarrito() {

    document.getElementById(
        "modalCarrito"
    ).style.display = "none";
}


/* =====================================
   ACTUALIZAR CARRITO
===================================== */

function actualizarCarrito() {

    let lista =
        document.getElementById(
            "lista-carrito"
        );

    let totalElemento =
        document.getElementById(
            "total"
        );

    // Si la página no tiene carrito
    if (!lista || !totalElemento) {
        return;
    }

    lista.innerHTML = "";

    let total = 0;

    carrito.forEach(function(producto) {

        let li =
            document.createElement("li");

        li.textContent =
            producto.nombre +
            " - $" +
            producto.precio;

        lista.appendChild(li);

        total += producto.precio;
    });

    // Mantiene sincronizado el almacenamiento
    localStorage.setItem(
        "carrito",
        JSON.stringify(carrito)
    );

    totalElemento.textContent =
        total;
}


/* =====================================
   VACIAR CARRITO
===================================== */

function vaciarCarrito() {

    carrito = [];

    localStorage.setItem(
        "carrito",
        JSON.stringify(carrito)
    );

    actualizarCarrito();

    alert(
        "Carrito vaciado"
    );
}


/* =====================================
   ABRIR FORMULARIO DE PAGO
===================================== */

function pagar() {

    if (carrito.length === 0) {

        alert(
            "No hay productos en el carrito"
        );

        return;
    }

    document.getElementById(
        "modalPago"
    ).style.display = "flex";
}


/* =====================================
   CERRAR FORMULARIO DE PAGO
===================================== */

function cerrarPago() {

    document.getElementById(
        "modalPago"
    ).style.display = "none";
}


/* =====================================
   CONFIRMAR PAGO
===================================== */

function confirmarPago() {

    let nombre =
        document.getElementById(
            "nombreCliente"
        ).value;

    let direccion =
        document.getElementById(
            "direccionCliente"
        ).value;

    let telefono =
        document.getElementById(
            "telefonoCliente"
        ).value;

    let metodo =
        document.querySelector(
            'input[name="metodoPago"]:checked'
        ).value;

    /*
      Validación de campos
    */
    if (

        nombre.trim() === "" ||

        direccion.trim() === "" ||

        telefono.trim() === ""

    ) {

        alert(
            "Completa todos los datos"
        );

        return;
    }

    /*
      Validación para tarjeta
    */
    if (metodo === "Tarjeta") {

        let tarjeta =
            document.getElementById(
                "numeroTarjeta"
            ).value;

        let titular =
            document.getElementById(
                "titularTarjeta"
            ).value;

        if (

            tarjeta.trim() === "" ||

            titular.trim() === ""

        ) {

            alert(
                "Completa los datos de la tarjeta"
            );

            return;
        }

        alert(
            "✅ Pago aprobado"
        );
    }

    /*
      Pago en efectivo
    */
    if (metodo === "Efectivo") {

        alert(
            "💵 Pago contra entrega seleccionado"
        );
    }

    /*
      Generar ticket
    */
    generarTicket(

        nombre,

        direccion,

        telefono,

        metodo
    );

    cerrarPago();
    cerrarCarrito();
}


/* =====================================
   GENERAR TICKET
===================================== */

function generarTicket(

    nombre,

    direccion,

    telefono,

    metodo

) {

    let ticketProductos =
        document.getElementById(
            "ticketProductos"
        );

    let ticketCantidad =
        document.getElementById(
            "ticketCantidad"
        );

    let ticketTotal =
        document.getElementById(
            "ticketTotal"
        );

    ticketProductos.innerHTML = "";

    let total = 0;

    carrito.forEach(function(producto) {

        let p =
            document.createElement("p");

        p.textContent =

            producto.nombre +

            " - $" +

            producto.precio;

        ticketProductos.appendChild(p);

        total += producto.precio;
    });

    ticketCantidad.textContent =
        carrito.length;

    ticketTotal.textContent =
        total;

    document.getElementById(
        "ticketCliente"
    ).textContent = nombre;

    document.getElementById(
        "ticketDireccion"
    ).textContent = direccion;

    document.getElementById(
        "ticketTelefono"
    ).textContent = telefono;

    document.getElementById(
        "ticketMetodo"
    ).textContent = metodo;

    document.getElementById(
        "ticketModal"
    ).style.display = "flex";
}


/* =====================================
   EVENTOS AL CARGAR PÁGINA
===================================== */

document.addEventListener(

    "DOMContentLoaded",

    function() {

        /*
         Si la página tiene carrito,
         mostrar contenido guardado.
        */
        actualizarCarrito();

        /*
         Configurar botón del ticket
        */
        let botonTicket =
            document.getElementById(
                "aceptarTicket"
            );

        if(botonTicket){

            botonTicket.addEventListener(

                "click",

                function() {

                    document
                        .getElementById(
                            "ticketModal"
                        )
                        .style.display = "none";

                    /*
                      Vaciar carrito
                    */
                    carrito = [];

                    /*
                      Eliminar datos guardados
                    */
                    localStorage.removeItem(
                        "carrito"
                    );

                    actualizarCarrito();
                }
            );
        }
    }
);


/* =====================================
   MOSTRAR U OCULTAR TARJETA
===================================== */

document.addEventListener(

    "change",

    function(evento) {

        if (

            evento.target.name ===
            "metodoPago"

        ) {

            let datosTarjeta =
                document.getElementById(
                    "datosTarjeta"
                );

            if (!datosTarjeta) {
                return;
            }

            if (

                evento.target.value ===
                "Tarjeta"

            ) {

                datosTarjeta.style.display =
                    "block";
            }

            else {

                datosTarjeta.style.display =
                    "none";
            }
        }
    }
);