// function somma(a, b) {
//   return a + b;
// }

// console.log(somma(3, 5));

// const somma = function (a, b) {
//   return a + b;
// };

// console.log(somma(3, 6));

// const somma = (a, b) => {
//   return a + b;
// };

// console.log(somma(3, 5));

// const quadrato = (num) => {
//   return num * num;
// };
// const quadrato = n => n **2;

// console.log(quadrato(4));

// const somma = (a, b) => a + b;
// const moltiplica = (a, b) => a * b;

// const eseguiOperazione = (a, b, operazione) => operazione(a, b);

// console.log(eseguiOperazione(3, 4, somma));
// console.log(eseguiOperazione(4, 4, moltiplica));

// function createTimer(tempo) {
//   return function () {
//     setTimeout(() => {
//       console.log("tempo scaduto");
//     }, 1000);
//   };
// }

// const timer = createTimer(2000);
// console.log(timer());

// function stampaOgniSecondo(tempo) {
//   return function () {
//     setInterval(() => {
//       console.log("stampa un messaggio");
//     }, tempo);
//   };
// }
// const timer = stampaOgniSecondo(3000);
// console.log(timer());

// function contatore(tempo) {
//   let somma = 0;
//   return function () {
//     setInterval(() => {
//       somma++;
//       console.log(somma);
//     }, tempo);
//   };
// }

// const timer = contatore(2000);
// timer();

// function eseguiFerma(start, stop, messaggio) {
//   const id = setInterval(() => {
//     console.log(messaggio);
//   }, start);

//   setTimeout(() => {
//     clearInterval(id);
//     console.log("Stop timer!");
//   }, stop);
// }

// eseguiFerma(2000, 6000, "Ciao!");

// function contoAllaRovescia(tempo) {
//   let contatore = 3;

//   const id = setInterval(() => {
//     contatore--;
//     console.log(contatore);

//     if (contatore <= 0) {
//       clearInterval(id);
//       console.log("Tempo scaduto!");
//     }
//   }, tempo);
// }

// contoAllaRovescia(2000);

// function contoAllaRovescia(n) {
//   let count = n;
//   const id = setInterval(() => {
//     if (count > 0) {
//       console.log(count);
//       count--;
//     } else {
//       console.log("tempo scaduto");
//       clearInterval(id);
//     }
//   }, 1000);
// }

// contoAllaRovescia(5);

// function sequenzaOperazioni(operazioni, intervallo) {
//   operazioni.forEach((operazione, index) => {
//     setTimeout(() => {
//       operazione();
//     }, intervallo * index);
//   });
// }

// sequenzaOperazioni(
//   [
//     () => console.log("Operazione 1"),
//     () => console.log("Operazione 2"),
//     () => console.log("Operazione 3"),
//   ],
//   2000
// );
