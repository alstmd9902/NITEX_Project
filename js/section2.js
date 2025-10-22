// book demo 클릭 시 overlay 열기
const bookDemoBtn = document.querySelector(".bookDemoBtn");
const overlayer = document.querySelector(".overlayer");
const closeBtn = overlayer.querySelector(".closeBtn");

bookDemoBtn.addEventListener("click", () => {
  overlayer.classList.add("active");
  overlayer.classList.remove("closing");
});

closeBtn.addEventListener("click", () => {
  overlayer.classList.add("closing");
  overlayer.classList.remove("active");
});

//달력 만드는 함수 todo 달력만드는거 다시 공부하기
const calendarDays = document.getElementById("calendarDays");
const monthYear = document.getElementById("monthYear");
const prevBtn = document.getElementById("prevMonth");
const nextBtn = document.getElementById("nextMonth");

let today = new Date();
let currentMonth = today.getMonth(); // 0~11
let currentYear = today.getFullYear();

const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

// 달력 그리기 함수
function renderCalendar(month, year) {
  monthYear.textContent = `${monthNames[month]} ${year}`;
  calendarDays.innerHTML = "";

  const firstDay = new Date(year, month, 1).getDay(); //이 달의 첫째 날이 무슨 요일인지 계산하는 코드 .getDay() → 해당 날짜의 요일을 숫자로 반환
  const daysInMonth = new Date(year, month + 1, 0).getDate(); //그 달의 “총 일수(며칠까지 있는지)”를 구하는 코드 즉, 0일은 이전 달의 마지막 날을 의미
  const offset = (firstDay + 6) % 7; //달력에서 “1일이 몇 번째 칸에 위치해야 하는지” 보정하는 코드

  // 월에 맞춰 날짜 앞쪽 빈칸
  for (let i = 0; i < offset; i++) {
    const empty = document.createElement("span");
    empty.className = "h-[38px] sm:h-[46px]";
    calendarDays.appendChild(empty);
  }

  // 위에 함수 가지고 날짜 채우기
  for (let d = 1; d <= daysInMonth; d++) {
    const span = document.createElement("span");
    span.className =
      "flex items-center justify-center h-[38px] w-[38px] sm:h-[46px] sm:w-[47px] border border-black/60 cursor-pointer transition";
    span.textContent = d; //span 태그에 집어넣기

    // 날짜 객체 생성
    const thisDate = new Date(year, month, d);
    const isPast =
      thisDate <
      new Date(today.getFullYear(), today.getMonth(), today.getDate());

    // 지난 날짜 → 회색 글씨, 클릭 불가
    if (isPast) {
      span.className =
        "flex items-center justify-center h-[38px] w-[38px] sm:h-[46px] sm:w-[47px] text-black/30 cursor-default select-none";
    } else {
      // 클릭 가능한 날짜
      span.classList.add("hover:bg-black", "hover:text-[#cff301]");
      span.addEventListener("click", () => {
        // 모든 날짜 초기화
        const allDays = calendarDays.querySelectorAll("span");
        allDays.forEach((el) =>
          el.classList.remove("bg-black", "text-[#cff301]")
        );
        // 클릭된 날짜 강조
        span.classList.add("bg-black", "text-[#cff301]");
      });
    }

    calendarDays.appendChild(span);
  }
}

// 이전 / 다음 버튼 클릭 이벤트
prevBtn.addEventListener("click", (e) => {
  e.preventDefault(); // form 전파 방지
  currentMonth--;
  if (currentMonth < 0) {
    currentMonth = 11;
    currentYear--;
  }
  renderCalendar(currentMonth, currentYear);
});

nextBtn.addEventListener("click", (e) => {
  e.preventDefault();
  currentMonth++;
  if (currentMonth > 11) {
    currentMonth = 0;
    currentYear++;
  }
  renderCalendar(currentMonth, currentYear);
});

// 초기 렌더
renderCalendar(currentMonth, currentYear);

//form success 시 thank you div 태그 보이기 나머지 form 태그 숨기기

const form = document.getElementById("contactForm");
const success = document.querySelector(".success");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  success.classList.remove("hidden");
  form.classList.add("hidden");
});
