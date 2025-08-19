// ==== FILTERING ====
const filterBtns   = document.querySelectorAll(".filters button");
const galleryImgs  = document.querySelectorAll(".gallery img");

filterBtns.forEach(btn=>{
  btn.addEventListener("click",()=>{
    filterBtns.forEach(b=>b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.getAttribute("data-filter");

    galleryImgs.forEach(img=>{
      if(filter === 'all' || img.dataset.category === filter){
        img.style.display = "block";
      } else {
        img.style.display = "none";
      }
    });
  });
});

// ==== LIGHTBOX ====
const lightbox     = document.querySelector(".lightbox");
const lightboxImg  = document.querySelector(".lightbox-img");
const closeBtn     = document.querySelector(".lightbox .close");
const nextBtn      = document.querySelector(".lightbox .next");
const prevBtn      = document.querySelector(".lightbox .prev");
let currentIndex   = 0;

galleryImgs.forEach((img, index)=>{
  img.addEventListener("click", ()=>{
    currentIndex = index;
    openLightbox(img.src);
  });
});

function openLightbox(src){
  lightboxImg.src = src;
  lightbox.classList.add("active");
}

closeBtn.addEventListener("click", ()=>{
  lightbox.classList.remove("active");
});

nextBtn.addEventListener("click", ()=>{
  currentIndex = (currentIndex + 1) % galleryImgs.length;
  lightboxImg.src = galleryImgs[currentIndex].src;
});

prevBtn.addEventListener("click", ()=>{
  currentIndex = (currentIndex - 1 + galleryImgs.length) % galleryImgs.length;
  lightboxImg.src = galleryImgs[currentIndex].src;
});
