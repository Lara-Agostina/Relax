const burbuja = document.getElementById('burbuja');
const instruccion = document.getElementById('instruccion');

function cicloRespiracion() {
    // Inhalar
    instruccion.innerText = "Inhala...";
    burbuja.className = "inner-circle expandir";

    setTimeout(() => {
        // Mantener
        instruccion.innerText = "Mantén el aire";
        
        setTimeout(() => {
            // Exhalar
            instruccion.innerText = "Exhala suavemente";
            burbuja.className = "inner-circle contraer";
        }, 3000); // Tiempo manteniendo

    }, 4000); // Tiempo inhalando
}

// Iniciar y repetir el ciclo cada 11 segundos
cicloRespiracion();
setInterval(cicloRespiracion, 11000);

const musica = document.getElementById('musica');
const btnSonido = document.getElementById('btn-sonido');
const icono = document.getElementById('icono');

btnSonido.addEventListener('click', () => {
    if (musica.paused) {
        musica.play();
        icono.innerText = "🔊"; // Icono de sonido activo
        btnSonido.style.backgroundColor = "#b2dfdb";
    } else {
        musica.pause();
        icono.innerText = "🔇"; // Icono de silencio
        btnSonido.style.backgroundColor = "white";
    }
});

// Dentro de la parte de inhalar:
document.body.style.backgroundColor = "#b2ebf2"; 

// Dentro de la parte de exhalar:
document.body.style.backgroundColor = "#e0f7fa";