// ハンバーガメニュー//
$(".hamburger").on("click", function () {
  $("#header").toggleClass("open");
});

$("#mask").on("click", function () {
  $("#header").removeClass("open");
});

$("#navi a").on("click", function () {
  $("#header").removeClass("open");
});

// worry //
const fadeEls = document.querySelectorAll(".fade-sep, .fade-up");

window.addEventListener("scroll", () => {
  fadeEls.forEach((el) => {
    const rect = el.getBoundingClientRect();

    if (rect.top < window.innerHeight - 100) {
      el.classList.add("show");
    }
  });
});

// meal //
const fadeElements = document.querySelectorAll(
  '.fade-sep, .meal-item, .meal-message, .fade-up'
);

window.addEventListener('scroll', () => {
  fadeElements.forEach((el) => {
    const rect = el.getBoundingClientRect();

    if (rect.top < window.innerHeight - 100) {
      el.classList.add('show');
    }
  });
});


// faq //
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach((item) => {
  const question = item.querySelector('.faq-question');

  question.addEventListener('click', () => {
    item.classList.toggle('open');
  });
});