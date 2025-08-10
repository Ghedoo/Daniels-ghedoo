// تحديد عنصر النافبار
const navbar = document.getElementById('navbar');

// عند التمرير في الصفحة
window.addEventListener('scroll', () => {
  if (window.scrollY > window.innerHeight) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// عند تحميل الصفحة إخفاء اللودر
window.addEventListener("load", function() {
  document.getElementById("loader").classList.add("hide");
});

// bc عدادات التقييم
   function startCounting(counter) {
    const target = +counter.getAttribute("data-count");
    let count = 0;
    const step = Math.ceil(target / 100);

    const interval = setInterval(() => {
      count += step;
      if (count >= target) {
        counter.textContent = target;
        clearInterval(interval);
      } else {
        counter.textContent = count;
      }
    }, 20);
  }

  function resetCounters() {
    document.querySelectorAll(".counter-number").forEach(counter => {
      counter.textContent = "0";
    });
  }

  window.addEventListener("scroll", () => {
    const section = document.querySelector(".bac");
    const sectionTop = section.getBoundingClientRect().top;
    const sectionBottom = section.getBoundingClientRect().bottom;
    const windowHeight = window.innerHeight;

    if (sectionTop < windowHeight && sectionBottom > 0) {
      // lببلش يعد
      document.querySelectorAll(".counter-number").forEach(counter => {
        if (counter.textContent === "0") {
          startCounting(counter);
        }
      });
    } else {
      // بيعيد الرقم للصفر
      resetCounters();
    }
  });

  