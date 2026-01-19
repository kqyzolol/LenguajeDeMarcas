
const dialogo = document.getElementById('miDialogo');
const abrir = document.getElementById('abrir');
const cerrar = document.getElementById('cerrar');

abrir.onclick = () => {
    dialogo.showModal();
};

cerrar.onclick = () => {
    dialogo.close();
};

const barra = document.getElementById('barra');
let progreso = 0;

setInterval(() => {
    progreso += 10;

    if (progreso > 100) {
        progreso = 0;
    }

    barra.value = progreso;
    barra.textContent = progreso + '%';
}, 500);

const caja = document.getElementById('caja');

caja.ondragstart = () => {
    console.log('Empezó el drag');
    caja.style.background = 'red';
};

caja.ondragend = () => {
    console.log('Se soltó el elemento');
    caja.style.background = '#4caf50';
};
