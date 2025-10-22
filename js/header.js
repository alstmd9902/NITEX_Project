const logoIcon = document.querySelector(".logo-icon");
const logoText = document.querySelector(".hero-heading");
const section1 = document.querySelector("#section1");
const section2 = document.querySelector("#section2");
const section3 = document.querySelector("#section3");

const pgNumber = document.querySelector(".pgnumber");
const progressContainer = document.querySelector(".progressbar");
const section2Title = document.querySelector("#section2 .section2-title");

//logo 색상 변경경
window.addEventListener("scroll", () => {
  let scrollY = window.scrollY;

  const headerHeight = 80; //헤더 높이값

  let s2Top = section2.offsetTop;
  let s2Title = section2Title.offsetTop;
  console.log(s2Title, "===========>");
  let s3Top = section3.offsetTop;

  let currentSection = 1;

  // 섹션 구간 판별
  if (scrollY + headerHeight >= s3Top) {
    currentSection = 3;
  }
  if (scrollY + headerHeight >= s2Title) {
    currentSection = 2;
  } else {
    currentSection = 1;
  }

  //헤더 높이값 더해서 정확히 section2 구간 부터 로고 색상 변경
  if (scrollY + headerHeight >= s2Top) {
    //  section2 진입 → 검정색
    logoIcon.classList.remove("fill-[#cff301]");
    logoIcon.classList.add("fill-black");
    logoText.classList.remove("text-[#cff301]");
    logoText.classList.add("text-black");
  } else {
    //  section2 이전(=section1 영역) → 형광색
    logoIcon.classList.remove("fill-black");
    logoIcon.classList.add("fill-[#cff301]");
    logoText.classList.remove("text-black");
    logoText.classList.add("text-[#cff301]");
  }

  //하단 progressbar
  pgNumber.textContent = `[0${currentSection}]`;
});
