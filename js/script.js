

const servicios = [
    {
        especialidad: "Cardiología",
        medico: "Dr. Luis Fernández",
        horario: "08:00 - 12:00",
        consultorio: "101"
    },
    {
        especialidad: "Pediatría",
        medico: "Dra. Ana Rodríguez",
        horario: "09:00 - 13:00",
        consultorio: "102"
    },
    {
        especialidad: "Medicina General",
        medico: "Dr. Carlos Mendoza",
        horario: "08:00 - 16:00",
        consultorio: "103"
    },
    {
        especialidad: "Dermatología",
        medico: "Dra. Sofía Pérez",
        horario: "14:00 - 18:00",
        consultorio: "104"
    }
];

const tabla = document.getElementById("tablaServicios");

if (tabla) {

    servicios.forEach(servicio => {

        tabla.innerHTML += `
        <tr>
            <td>${servicio.especialidad}</td>
            <td>${servicio.medico}</td>
            <td>${servicio.horario}</td>
            <td>${servicio.consultorio}</td>
        </tr>
        `;

    });

}



const formulario = document.getElementById("formulario");

if (formulario) {

    formulario.addEventListener("submit", function (e) {

        e.preventDefault();

        let nombre = document.getElementById("nombre").value.trim();
        let correo = document.getElementById("correo").value.trim();
        let telefono = document.getElementById("telefono").value.trim();
        let especialidad = document.getElementById("especialidad").value;
        let mensaje = document.getElementById("mensaje").value.trim();

        let respuesta = document.getElementById("respuesta");

        if (
            nombre === "" ||
            correo === "" ||
            telefono === "" ||
            especialidad === "" ||
            mensaje === ""
        ) {

            respuesta.innerHTML = `
            <div class="alert alert-danger">
                Todos los campos son obligatorios.
            </div>
            `;

            return;
        }

        respuesta.innerHTML = `
        <div class="alert alert-success">
            <h4>Solicitud enviada correctamente</h4>
            <p>Gracias por confiar en SaludPlus. Nos comunicaremos contigo muy pronto.</p>
        </div>
        `;

        formulario.reset();

    });

}



document.querySelectorAll('a[href^="#"]').forEach(ancla => {

    ancla.addEventListener("click", function (e) {

        e.preventDefault();

        document.querySelector(this.getAttribute("href")).scrollIntoView({

            behavior: "smooth"

        });

    });

});