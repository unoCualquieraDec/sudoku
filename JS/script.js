'use strict';
// Ruben 
const tablero = document.getElementById('tablero');
const numeros = document.getElementById('numeros');
let celdaSeleccionada = null;

var board = [
    "--74916-5",
    "2---6-3-9",
    "-----7-1-",
    "-586----4",
    "--3----9-",
    "--62--187",
    "9-4-7---2",
    "67-83----",
    "81--45---"
]

var solution = [
    "387491625",
    "241568379",
    "569327418",
    "758619234",
    "123784596",
    "496253187",
    "934176852",
    "675832941",
    "812945763"
]

// ============================
// crear tablero 9x9
// ============================
for (let fila = 0; fila < 9; fila++) {
  for (let col = 0; col < 9; col++) {
    const celda = document.createElement('div');
    celda.classList.add('celda', `fila-${fila}`, `col-${col}`);

    // al hacer clic seleccionamos la celda
    celda.addEventListener('click', () => {
      // Quitamos selección anterior
      if (celdaSeleccionada) celdaSeleccionada.style.outline = 'none';

      // guardamos la nueva
      celdaSeleccionada = celda;
      celda.style.outline = '2px solid #00f';
    });

    //rellenar el tablero con los valores de board
    if(board[fila][col] !== '-'){
      celda.textContent = board[fila][col];
    }

    //si la celda tiene un numero que no se rellene
    if(celda.textContent !== ''){
      celda.style.pointerEvents = 'none';
    }

    tablero.appendChild(celda);
  }
}

// ============================
// crear botones del 1 al 9
// ============================
for (let n = 1; n <= 9; n++) {
  const boton = document.createElement('div');
  boton.classList.add('numero');
  boton.textContent = n;

  // al hacer clic en un numero se coloca en la celda seleccionada
  boton.addEventListener('click', () => {
    if (celdaSeleccionada) {
      celdaSeleccionada.textContent = n;
      celdaSeleccionada.style.color = '#000';
      celdaSeleccionada.style.outline = 'none';
      celdaSeleccionada = null;
    } else {
      alert('Selecciona una celda primero');
    }
  });

  numeros.appendChild(boton);
}
