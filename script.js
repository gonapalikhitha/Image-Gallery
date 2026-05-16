const images = [
  "https://picsum.photos/id/1015/700/500",
  "https://picsum.photos/id/1011/700/500",
  "https://picsum.photos/id/1025/700/500",
  "https://picsum.photos/id/1043/700/500",
  "https://picsum.photos/id/1031/700/500",
  "https://picsum.photos/id/1050/700/500"
];

let currentIndex = 0;

// OPEN LIGHTBOX

function openLightbox(index){

  currentIndex = index;

  document.getElementById("lightbox").style.display = "flex";

  document.getElementById("lightbox-img").src = images[currentIndex];
}

// CLOSE LIGHTBOX

function closeLightbox(){

  document.getElementById("lightbox").style.display = "none";
}

// NEXT IMAGE

function nextImage(){

  currentIndex = (currentIndex + 1) % images.length;

  document.getElementById("lightbox-img").src = images[currentIndex];
}

// PREVIOUS IMAGE

function prevImage(){

  currentIndex = (currentIndex - 1 + images.length) % images.length;

  document.getElementById("lightbox-img").src = images[currentIndex];
}

// FILTER FUNCTION

function filterImages(category){

  let cards = document.querySelectorAll(".card");

  cards.forEach(card => {

    if(category === "all"){
      card.style.display = "block";
    }

    else if(card.classList.contains(category)){
      card.style.display = "block";
    }

    else{
      card.style.display = "none";
    }

  });
}