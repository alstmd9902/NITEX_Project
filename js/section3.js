const imgSlide = document.querySelector(".imgSlide");
const slides = imgSlide.querySelectorAll("li");

const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

let currentIndex = 0;
const totalSlides = slides.length;

// 버튼 이벤트
prevBtn.addEventListener("click", () => {
  currentIndex--;
  if (currentIndex < 0) currentIndex = totalSlides - 1;
  imgSlide.style.transform = `translateX(-${
    currentIndex * slides[0].offsetWidth
  }px)`;
  imgSlide.style.transition = "transform 0.6s ease";
});

nextBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex >= totalSlides) currentIndex = 0;
  imgSlide.style.transform = `translateX(-${
    currentIndex * slides[0].offsetWidth
  }px)`;
  imgSlide.style.transition = "transform 0.6s ease";
});
