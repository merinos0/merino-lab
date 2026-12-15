const aceleracion = document.querySelector('#aceleracion');
const entradas = document.querySelector('#entradas');
const marcas = document.querySelector('#marcas');
const brocha = document.querySelector('#brocha');
const tabla = document.querySelector('#tabla');
const resultado = document.querySelector('#resultado');
const probar = document.querySelector('#probar');
const iniciales = [2, 5, 8, 11];
let animacion = 0;

function tiempo(x, a) {
    return Math.sqrt(2 * x / a);
}

function posiciones() {
    return [...entradas.querySelectorAll('input')].map(input => input.valueAsNumber);
}

for (let i = 0; i < 4; i++) {
    const label = document.createElement('label');
    label.textContent = `Marca ${i + 1} (m)`;
    const input = document.createElement('input');
    input.type = 'number';
    input.min = 0;
    input.max = 25;
    input.step = 0.25;
    input.value = iniciales[i];
    label.append(input);
    entradas.append(label);
    input.addEventListener('input', actualizar);
}

function actualizar() {
    cancelAnimationFrame(animacion);
    probar.disabled = false;
    brocha.style.left = '0%';
    resultado.textContent = 'Ajusta las marcas y prueba tu solución.';
    const a = Number(aceleracion.value);
    document.querySelector('#valor').value = a.toFixed(1);
    marcas.replaceChildren();
    tabla.replaceChildren();
    posiciones().forEach((x, i) => {
        if (!Number.isFinite(x) || x < 0 || x > 25) return;
        const marca = document.createElement('div');
        marca.className = 'marca';
        marca.style.left = `${x / 25 * 100}%`;
        const texto = document.createElement('span');
        texto.textContent = i + 1;
        marca.append(texto);
        marcas.append(marca);
        const fila = tabla.insertRow();
        [i + 1, `${x.toFixed(2)} m`, `${tiempo(x, a).toFixed(2)} s`, `${i + 1} s`].forEach(v => {
            fila.insertCell().textContent = v;
        });
    });
}

probar.addEventListener('click', () => {
    const x = posiciones();
    if (x.some((v, i) => !Number.isFinite(v) || v < 0 || v > 25 || (i > 0 && v <= x[i - 1]))) {
        resultado.textContent = 'Las cuatro marcas deben estar en orden y dentro de la pared.';
        return;
    }
    const a = Number(aceleracion.value);
    const tiempos = x.map(v => tiempo(v, a));
    const aciertos = tiempos.filter((t, i) => Math.abs(t - i - 1) <= 0.10).length;
    const inicio = performance.now();
    probar.disabled = true;
    function avanzar(ahora) {
        const t = (ahora - inicio) / 1000;
        const distancia = Math.min(25, a * t * t / 2);
        brocha.style.left = `${distancia / 25 * 100}%`;
        [...marcas.children].forEach((marca, i) => {
            marca.style.background = distancia >= x[i] ? '#bd512f' : '#375e60';
        });
        if (distancia < 25) animacion = requestAnimationFrame(avanzar);
        else {
            probar.disabled = false;
            resultado.textContent = aciertos === 4 ? '¡Las cuatro marcas llegaron a tiempo!' : `${aciertos} de 4 marcas a tiempo (tolerancia: 0.10 s).`;
        }
    }
    animacion = requestAnimationFrame(avanzar);
});

aceleracion.addEventListener('input', actualizar);
document.querySelector('#reiniciar').addEventListener('click', () => {
    aceleracion.value = 2;
    [...entradas.querySelectorAll('input')].forEach((input, i) => input.value = iniciales[i]);
    actualizar();
});
actualizar();
