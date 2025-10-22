//  공용 컴포넌트 로더
async function loadComponent(id, htmlPath, scriptPath) {
  try {
    const res = await fetch(htmlPath);
    if (!res.ok) throw new Error(`${htmlPath} 로드 실패`);
    const html = await res.text();
    document.getElementById(id).innerHTML = html;

    // JS 파일도 같이 로드
    if (scriptPath) {
      const script = document.createElement("script");
      script.src = scriptPath;
      script.type = "module";
      script.defer = true;
      document.body.appendChild(script);
      console.log(`---> ${scriptPath} 로드 완료`);
    }
  } catch (err) {
    console.error(err);
  }
}

//  header, main 로드

await loadComponent("main", "./components/main.html");
await loadComponent(
  "section1",
  "./components/section1.html",
  "./js/section1.js"
);
await loadComponent(
  "section2",
  "./components/section2.html",
  "./js/section2.js"
);
await loadComponent(
  "section3",
  "./components/section3.html",
  "./js/section3.js"
);
await loadComponent("header", "./components/header.html", "./js/header.js");

//  GSAP 인트로 애니메이션
// window.addEventListener('load', () => {
//   const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });

//   // 초기 설정
//   gsap.set('#shapeOverlay', { opacity: 0, visibility: 'hidden' });
//   gsap.set('#shape', { scale: 0.1, transformOrigin: 'center center' });

//   // 1️형광 네모가 자연스럽게 등장
//   tl.set('#shapeOverlay', { visibility: 'visible' });
//   tl.to('#shapeOverlay', { opacity: 1, duration: 0.12, ease: 'power1.out' }, 0);
//   tl.to('#shape', { scale: 0.1, duration: 0.2, ease: 'power3.out' });

//   // 2️ 부드럽게 확대 → 화면 전체 덮기
//   tl.to('#shape', {
//     scale: 24,
//     duration: 0.8,
//     ease: 'power4.inOut',
//   });

//   // 3️ 화면이 형광색으로 유지되며 잠시 안정
//   tl.to(
//     '#shapeOverlay',
//     {
//       backgroundColor: '#E6FF00',
//       duration: 0.1,
//       ease: 'power1.inOut',
//     },
//     '-=0.4'
//   );

//   // 4️ 점점 사라지며 콘텐츠 등장 (자연스럽게 연결)
//   tl.to(
//     '#shapeOverlay',
//     {
//       opacity: 0,
//       duration: 0.8,
//       ease: 'power2.inOut',
//       onComplete: () => {
//         document.getElementById('shapeOverlay').remove();
//         // header, main, footer 페이드인
//         gsap.to(['#header', '#main', '#footer'], {
//           opacity: 1,
//           duration: 1.0,
//           ease: 'power2.out',
//         });
//         document.querySelectorAll('#header, #main, #footer').forEach((el) => {
//           el.classList.remove('pointer-events-none');
//         });
//       },
//     },
//     '-=0.3' // 동시에 서서히 사라지기 시작
//   );
// });

//// js/main.js (추가)
// loadComponent("section1", "./components/section1.html").then(() => {
//   import("./video-slide.js");
// });

// loadComponent("section2", "./components/section2.html").then(() => {
//   import("./products.js");
// });
