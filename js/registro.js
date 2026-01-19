const form = document.getElementById("formMascotas");
const listaMascotas = document.getElementById("listaMascotas")

let mascotas = [];

form.addEventListener("submit", function(event) {
    event.preventDefault();
    agregarMascota();

});

function agregarMascota () {

    const nombre = document.getElementById("nombre").value;
    const tipo = document.getElementById("tipo").value;
    const edad = document.getElementById("edad").value;
    const dueno = document.getElementById("dueno").value;
    const color = document.getElementById("color").value;

    const mascota = {
        nombre: nombre,
        tipo: tipo,
        edad: edad,
        dueño: dueno,
        color: color
    };

    mascotas.push(mascota);

    guardarLocalStorage();

    mostrarMascotas();

    form.reset();

    function guardarLocalStorage() {
        localStorage.setItem("mascotas", JSON.stringify(mascotas));
    }

    window.onload = function() {

    const datos = localStorage.getItem("mascotas");

    if (datos) {
        mascotas = JSON.parse(datos);
        mostrarMascotas();
    }

};

function mostrarMascotas() {

    listaMascotas.innerHTML = "";

    mascotas.forEach(function (mascota, index) {

        const div = document.createElement("div");
        div.classList.add("mascota");

        div.innerHTML = `
            <h4>${mascota.nombre}</h4>
            <p>Tipo: ${mascota.tipo}</p>
            <p>Edad: ${mascota.edad}</p>
            <p>Dueno: ${mascota.dueno}</p>
            <p>Color: ${mascota.color}</p>
        `;

        const botonEliminar = document.createElement("button");
        botonEliminar.textContent = "Eliminar";

        botonEliminar.addEventListener("click", function () {
            eliminarMascota(index);
        });

        div.appendChild(botonEliminar);
        listaMascotas.appendChild(div);
    });

}



function eliminarMascota(index) {

    mascotas.splice(index, 1);

    guardarLocalStorage();

    mostrarMascotas();

}

}