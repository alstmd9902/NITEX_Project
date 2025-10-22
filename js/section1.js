const contact = document.querySelector(".contactText");
console.log(contact);
const overlayer = document.querySelector(".overlay");
console.log(overlayer);
const closeBtn = document.querySelector(".closeBtn");

contact.addEventListener("click", function () {
  overlayer.classList.add("active");
  overlayer.classList.remove("closingg");
});
closeBtn.addEventListener("click", function () {
  overlayer.classList.remove("active");
  overlayer.classList.add("closingg");
});

// select 버튼 클릭 이벤트
const countryBtn = document.querySelector(".countryBtn button");
const countryList = document.getElementById("countryList");
const selectedText = countryBtn.querySelector("span span");
const ul = countryList.querySelector("ul");

//  버튼 클릭 시 드롭다운 토글
countryBtn.addEventListener("click", (e) => {
  e.stopPropagation(); // window 클릭 이벤트랑 겹치지 않게
  countryList.classList.toggle("hidden");
});

// 외부 클릭 시 닫기
window.addEventListener("click", (e) => {
  if (!countryBtn.contains(e.target)) {
    countryList.classList.add("hidden");
  }
});

// 예시 데이터 배열
const countries = [
  "어렵다",
  "어려워",
  "핵 어려워",
  "도와줘",
  "도움이 필요해",
  "가나다라마",
  "Abcdeeee",
  "123123123478",
  "피자",
  "떡볶이 먹고싶다",
  "족발땡김",
  "여행가고싶다",
  "돈많은 백수의 삶",
  "개발새발 프론트",
];

countries.sort();

// 배열을 <li>로 변환해서 추가
countries.forEach((country) => {
  const li = document.createElement("li");
  li.textContent = country;
  li.classList.add("cursor-pointer", "p-3", "text-sm");

  // 클릭 이벤트 등록
  li.addEventListener("click", () => {
    // 모든 li 초기화
    document.querySelectorAll("#countryList li").forEach((item) => {
      item.classList.remove("bg-gray-200", "font-bold");
    });

    // 클릭된 항목 강조
    li.classList.add("bg-gray-200", "font-bold");

    // 선택된 텍스트 반영
    selectedText.textContent = li.textContent;
    selectedText.style.color = "#000000";

    // 드롭다운 닫기
    countryList.classList.add("hidden");
  });

  ul.appendChild(li);
});

//form success 시 thank you div 태그 보이기 나머지 form 태그 숨기기

const form = document.getElementById("contactForm");
const success = document.querySelector(".success");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  success.classList.remove("hidden");
  form.classList.add("hidden");
});
