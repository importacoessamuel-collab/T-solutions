var DataFesta = new Date(2027, 9, 10, 15, 0, 0);

function actualizar () {
    var Agora = new Date();
    var diff = DataFesta - Agora;
    if (diff < 0) {
        document.getElementById("contagem").innerHTML = "É Hoje!";
        return;
    }
    var dias = Math.floor(diff / (1000*60*60*24));
    var horas = Math.floor((diff % (1000*60*60*24)) / (1000*60*60));
    var minutos = Math.floor((diff %(1000*60*60)) / (1000*60));

    document.getElementById("contagem").innerHTML = "Faltam " + dias + " Dias e "+ horas + " Hrs";
}

setInterval(actualizar, 1000);
actualizar();


const slideshow = document.querySelector('.slideshow');
const slides = document.querySelectorAll('.slide');
let indexAtual = 0;
let intervalo = null;

function mudarFoto() {
  slides[indexAtual].classList.remove('ativo');
  indexAtual = (indexAtual + 1) % slides.length;
  slides[indexAtual].classList.add('ativo');
}

function iniciarSlideshow() {
  if (!intervalo) {
    intervalo = setInterval(mudarFoto, 5000); // 5000 ms = 5 segundos
  }
}

function pausarSlideshow() {
  clearInterval(intervalo);
  intervalo = null;
}

// Pausa ao passar o rato por cima e retoma ao sair
slideshow.addEventListener('mouseenter', pausarSlideshow);
slideshow.addEventListener('mouseleave', iniciarSlideshow);

// Inicia automaticamente ao carregar a página
if (slides.length > 1) {
  iniciarSlideshow();
}
