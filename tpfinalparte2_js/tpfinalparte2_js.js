//video de Gianella Piccinelli: https://youtu.be/58pCzwjyboE

let juego;
let musica;
//variables para cargar imagenes y música
let imgFondo, imgPlayer, imgObstaculo, imgPatrulla;

function preload() {
imgFondo = loadImage('data/fondo.jpg');
imgPlayer = loadImage('data/player.png');
imgPatrulla = loadImage('data/patrulla.png');
}

function setup() {
createCanvas(800, 400);
musica = document.getElementById("musica");
musica.volume = 0.3;
juego = new Juego();
}

function draw() {
  background(150);
  juego.actualizar();
  juego.dibujar();
}

function keyPressed() {
  juego.teclaPresionada(keyCode);
}

function mousePressed() {
  juego.clicMouse(mouseX, mouseY);
}

function keyPressed() {
  if (key === 'r' || key === 'R') {
    juego.reiniciar();
    juego.iniciarMusica();
  }

  if (key === 'c' || key === 'C') {
    juego.mostrarColisiones = !juego.mostrarColisiones;
  }
}
