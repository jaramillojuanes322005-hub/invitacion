
// 1. Configuramos la fecha del evento
// Enero es el mes 0 en JavaScript.
const fechaEvento = new Date(2027, 0, 1, 16, 0, 0).getTime();

// 2. Número de WhatsApp
const telefono = "573184274395";


// 3. Función para actualizar la cuenta regresiva
function actualizarContador() {

    const ahora = new Date().getTime();

    const diferencia = fechaEvento - ahora;

    // Si el evento ya comenzó
    if (diferencia <= 0) {

        document.querySelector(".contador").innerHTML =
            "¡Hoy celebramos la llegada de Salomé! 💗";

        return;
    }

    // Calculamos los días, horas, minutos y segundos
    const dias = Math.floor(
        diferencia / (1000 * 60 * 60 * 24)
    );

    const horas = Math.floor(
        (diferencia % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutos = Math.floor(
        (diferencia % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const segundos = Math.floor(
        (diferencia % (1000 * 60)) / 1000
    );

    // Mostramos los resultados en el HTML
    document.getElementById("dias").textContent = dias;
    document.getElementById("horas").textContent = horas;
    document.getElementById("minutos").textContent = minutos;
    document.getElementById("segundos").textContent = segundos;

}


// 4. Ejecutamos el contador cada segundo
actualizarContador();

setInterval(actualizarContador, 1000);


// 5. Botón para confirmar asistencia
document.getElementById("btnSi").addEventListener("click", function() {

    const mensaje =
        "¡Hola! Confirmo mi asistencia al Baby Shower de Salomé. 💗";

    const enlace =
        "https://wa.me/" + telefono +
        "?text=" + encodeURIComponent(mensaje);

    this.href = enlace;

});


// 6. Botón para informar que no asistirá
document.getElementById("btnNo").addEventListener("click", function() {

    const mensaje =
        "¡Hola! Muchas gracias por la invitación al Baby Shower de Salomé. Lamentablemente no podré asistir. 💗";

    const enlace =
        "https://wa.me/" + telefono +
        "?text=" + encodeURIComponent(mensaje);

    this.href = enlace;

});
