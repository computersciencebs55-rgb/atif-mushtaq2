/* ✅ THEME TOGGLE */
const themeToggle = document.getElementById("theme-toggle");
const body = document.body;

// Load saved mode
if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark-mode");
}

themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark-mode");

  if (body.classList.contains("dark-mode")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});


/* ✅ SCROLL REVEAL */
function reveal() {
  let reveals = document.querySelectorAll(".reveal");

  for (let i = 0; i < reveals.length; i++) {
    let windowHeight = window.innerHeight;
    let elementTop = reveals[i].getBoundingClientRect().top;
    let elementVisible = 100;

    if (elementTop < windowHeight - elementVisible) {
      reveals[i].classList.add("active");
    }
  }
}

window.addEventListener("scroll", reveal);
reveal(); // Trigger on load


/* ✅ Optional - Floating WhatsApp Logic
   (if future features needed)
*/

// const whatsappBtn = document.querySelector(".whatsapp-float");
// window.addEventListener("scroll", () => {
//   if (window.scrollY > 150) {
//     whatsappBtn.style.opacity = "1";
//   } else {
//     whatsappBtn.style.opacity = "0.6";
//   }
// });