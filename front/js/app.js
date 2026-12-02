const API = "https://miraculousximena.atwebpages.com/bella-beauty/api/";

const form = document.getElementById("formProducto");
const tabla = document.getElementById("tablaProductos");
const id = document.getElementById("id");
const nombre = document.getElementById("nombre");
const categoria = document.getElementById("categoria");
const precio = document.getElementById("precio");
const stock = document.getElementById("stock");
const btnGuardar = document.getElementById("btnGuardar");
const btnCancelar = document.getElementById("btnCancelar");

// CONSULTAR TODOS LOS PRODUCTOS

async function cargarProductos() {
    try {
        const respuesta = await fetch(
            API + "seleccionarTodos.php"
        );

        if (!respuesta.ok) {
            throw new Error("No se pudieron consultar los productos");
        }

        const productos = await respuesta.json();

        tabla.innerHTML = "";

        productos.forEach(producto => {
            const fila = tabla.insertRow();

            [
                producto.id,
                producto.nombre,
                producto.categoria,
                "$" + producto.precio,
                producto.stock
            ].forEach(valor => {
                fila.insertCell().textContent = valor;
            });

            const acciones = fila.insertCell();

            const editar = document.createElement("button");
            editar.textContent = "Editar";
            editar.className = "btn btn-warning btn-sm m-1";
            editar.onclick = () => editarProducto(producto.id);

            const eliminar = document.createElement("button");
            eliminar.textContent = "Eliminar";
            eliminar.className = "btn btn-danger btn-sm m-1";
            eliminar.onclick = () => eliminarProducto(producto.id);

            acciones.append(editar, eliminar);
        });

    } catch (error) {
        Swal.fire("Error", error.message, "error");
    }
}

// AGREGAR Y ACTUALIZAR PRODUCTOS

form.addEventListener("submit", async function(evento) {
    evento.preventDefault();

    const datos = {
        id: id.value,
        nombre: nombre.value,
        categoria: categoria.value,
        precio: Number(precio.value),
        stock: Number(stock.value)
    };

    const archivo = id.value
        ? "actualizar.php"
        : "agregar.php";

    const metodo = id.value ? "PUT" : "POST";

    try {
        const respuesta = await fetch(API + archivo, {
            method: metodo,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(datos)
        });

        const resultado = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(resultado.error || "Error al guardar");
        }

        Swal.fire({
            title: "¡Listo!",
            text: resultado.mensaje,
            icon: "success",
            confirmButtonColor: "#d875a4"
        });

        limpiarFormulario();
        cargarProductos();

    } catch (error) {
        Swal.fire("Error", error.message, "error");
    }
});

// SELECCIONAR UN PRODUCTO PARA EDITAR

async function editarProducto(idProducto) {
    try {
        const respuesta = await fetch(
            API + "seleccionar.php?id=" + idProducto
        );

        if (!respuesta.ok) {
            throw new Error("Producto no encontrado");
        }

        const producto = await respuesta.json();

        id.value = producto.id;
        nombre.value = producto.nombre;
        categoria.value = producto.categoria;
        precio.value = producto.precio;
        stock.value = producto.stock;

        btnGuardar.textContent = "Actualizar producto";
        btnCancelar.classList.remove("d-none");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    } catch (error) {
        Swal.fire("Error", error.message, "error");
    }
}

// ELIMINAR PRODUCTOS

async function eliminarProducto(idProducto) {

    const confirmar = await Swal.fire({
        title: "¿Eliminar producto?",
        text: "Esta acción no se puede deshacer",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d875a4",
        cancelButtonColor: "#999999",
        confirmButtonText: "Sí, eliminar",
        cancelButtonText: "Cancelar"
    });

    if (!confirmar.isConfirmed) {
        return;
    }

    try {
        const respuesta = await fetch(
            API + "eliminar.php?id=" + idProducto,
            {
                method: "DELETE"
            }
        );

        const resultado = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(resultado.error || "Error al eliminar");
        }

        Swal.fire(
            "¡Eliminado!",
            resultado.mensaje,
            "success"
        );

        limpiarFormulario();
        cargarProductos();

    } catch (error) {
        Swal.fire("Error", error.message, "error");
    }
}

// LIMPIAR FORMULARIO

function limpiarFormulario() {
    form.reset();
    id.value = "";
    btnGuardar.textContent = "Guardar producto";
    btnCancelar.classList.add("d-none");
}

btnCancelar.addEventListener("click", limpiarFormulario);

// CARGAR PRODUCTOS AL ABRIR LA PAGINA

document.addEventListener("DOMContentLoaded", cargarProductos);