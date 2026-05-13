const API_PRODUCTOS = "http://localhost:8080/api/productos";

const API_USUARIOS = "http://localhost:8080/api/usuarios";


// =====================================
// INICIO
// =====================================

window.onload = () => {

    // Si existe la tabla cargar productos
    if(document.getElementById("listaProductos")){

        cargarProductos();
    }
};


// =====================================
// LOGIN
// =====================================

async function login(event){

    event.preventDefault();

    const correo = document.getElementById("correo").value;

    const password = document.getElementById("password").value;

    try{

        const response = await fetch(API_USUARIOS);

        const usuarios = await response.json();

        const usuario = usuarios.find(u =>
            u.correo === correo &&
            u.contrasena === password
        );

        if(usuario){

            localStorage.setItem(
                "usuario",
                JSON.stringify(usuario)
            );

            window.location.href = "dasboard.html";

        }else{

            alert("Correo o contraseña incorrectos");
        }

    }catch(error){

        console.error(error);

        alert("Error conectando backend");
    }
}


// =====================================
// REGISTRO
// =====================================

async function registrar(event){

    event.preventDefault();

    const usuario = {

        nombre: document.getElementById("nombre").value,

        correo: document.getElementById("correo").value,

        edad: 18,

        rol: "USUARIO",

        estado: "ACTIVO",

        contrasena: document.getElementById("password").value
    };

    try{

        const response = await fetch(API_USUARIOS,{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body: JSON.stringify(usuario)
        });

        if(response.ok){

            alert("Usuario registrado correctamente");

            window.location.href = "login.html";

        }else{

            alert("Error registrando usuario");
        }

    }catch(error){

        console.error(error);

        alert("Error conectando backend");
    }
}


// =====================================
// CARGAR PRODUCTOS
// =====================================

async function cargarProductos(){

    try{

        const response = await fetch(API_PRODUCTOS);

        const productos = await response.json();

        mostrarProductos(productos);

    }catch(error){

        console.error(error);

        alert("Error cargando productos");
    }
}


// =====================================
// MOSTRAR PRODUCTOS
// =====================================

function mostrarProductos(productos){

    const lista = document.getElementById("listaProductos");

    lista.innerHTML = "";

    productos.forEach(producto => {

        lista.innerHTML += `

            <tr>

                <td>${producto.id ?? ""}</td>

                <td>${producto.nombre ?? ""}</td>

                <td>${producto.categoria ?? ""}</td>

                <td>${producto.stock ?? ""}</td>

                <td>$${producto.precio ?? ""}</td>

                <td>

                    <button 
                        class="btn-delete"
                        onclick="eliminarProducto(${producto.id})"
                    >
                        Borrar
                    </button>

                </td>

            </tr>
        `;
    });
}


// =====================================
// GUARDAR PRODUCTO
// =====================================

async function guardarProducto(){

    const nombre = document.getElementById("nombreProducto").value;

    const categoria = document.getElementById("categoriaProducto").value;

    const stock = document.getElementById("stockProducto").value;

    const precio = document.getElementById("precioProducto").value;


    // VALIDAR CAMPOS

    if(
        nombre === "" ||
        categoria === "" ||
        stock === "" ||
        precio === ""
    ){

        alert("Completa todos los campos");

        return;
    }


    const producto = {

        nombre: nombre,

        categoria: categoria,

        stock: parseInt(stock),

        precio: parseFloat(precio)
    };


    try{

        const response = await fetch(API_PRODUCTOS,{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body: JSON.stringify(producto)
        });


        if(response.ok){

            limpiarFormulario();

            cargarProductos();

            alert("Producto guardado");

        }else{

            alert("Error guardando producto");
        }

    }catch(error){

        console.error(error);

        alert("Error conectando backend");
    }
}


// =====================================
// ELIMINAR PRODUCTO
// =====================================

async function eliminarProducto(id){

    const confirmar = confirm(
        "¿Seguro que quieres eliminar este producto?"
    );

    if(!confirmar){

        return;
    }

    try{

        const response = await fetch(
            `${API_PRODUCTOS}/${id}`,
            {
                method:"DELETE"
            }
        );

        if(response.ok){

            cargarProductos();

            alert("Producto eliminado");

        }else{

            alert("No se pudo eliminar");
        }

    }catch(error){

        console.error(error);

        alert("Error eliminando producto");
    }
}


// =====================================
// LIMPIAR FORMULARIO
// =====================================

function limpiarFormulario(){

    document.getElementById("nombreProducto").value = "";

    document.getElementById("categoriaProducto").value = "";

    document.getElementById("stockProducto").value = "";

    document.getElementById("precioProducto").value = "";
}


// =====================================
// LOGOUT
// =====================================

function logout(){

    localStorage.removeItem("usuario");

    window.location.href = "login.html";
}