let pocition = 0;
let speed = 200; // Velocidad de movimiento en píxeles
let maxPosition = 1200; // Posición máxima antes de reiniciar
let direction = 1; // 1 para derecha, -1 para izquierda

const img = document.getElementById("polites");
const button = document.querySelector("button");

function caminar() {
     pocition += 10 * direction; // Incrementa la posición según la dirección
     img.style.left = pocition + "px";
     if (pocition >= maxPosition || pocition <= 0) {
          direction *= -1; // Cambia la dirección
     }
}