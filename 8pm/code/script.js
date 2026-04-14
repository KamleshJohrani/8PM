let next_1 = document.querySelectorAll(".next1");
let prev_1 = document.querySelectorAll(".prev1");
let next_2 = document.querySelectorAll(".next2");
let prev_2 = document.querySelectorAll(".prev2");
let next_3 = document.querySelectorAll(".next3");
let prev_3 = document.querySelectorAll(".prev3");

function slider_1() {
  let index = 0;
  let maxIndex = 3;
  function moveSlider() {
    gsap.to(".featured-1-products-slider", {
      x: `-${index * 104}%`,
      duration: 0.5,
      ease: "power2.out",
    });
  }

  function updateButtons() {
    next_1.forEach((btn) => (btn.disabled = index === maxIndex));
    prev_1.forEach((btn) => (btn.disabled = index === 0));
  }

  next_1.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (index < maxIndex) {
        index++;
        moveSlider();
        updateButtons();
      }
    });
  });

  prev_1.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (index > 0) {
        index--;
        moveSlider();
        updateButtons();
      }
    });
  });

  // 👉 initial state
  updateButtons();
}

function slider_2() {
  let index = 0;
  let maxIndex = 3;
  function moveSlider() {
    gsap.to(".featured-2-products-slider", {
      x: `-${index * 104}%`,
      duration: 0.5,
      ease: "power2.out",
    });
  }

  function updateButtons() {
    next_2.forEach((btn) => (btn.disabled = index === maxIndex));
    prev_2.forEach((btn) => (btn.disabled = index === 0));
  }

  next_2.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (index < maxIndex) {
        index++;
        moveSlider();
        updateButtons();
      }
    });
  });

  prev_2.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (index > 0) {
        index--;
        moveSlider();
        updateButtons();
      }
    });
  });

  // 👉 initial state
  updateButtons();
}
function slider_3() {
  let index = 0;
  let maxIndex = 3;
  function moveSlider() {
    gsap.to(".featured-3-products-slider", {
      x: `-${index * 104}%`,
      duration: 0.5,
      ease: "power2.out",
    });
  }

  function updateButtons() {
    next_3.forEach((btn) => (btn.disabled = index === maxIndex));
    prev_3.forEach((btn) => (btn.disabled = index === 0));
  }

  next_3.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (index < maxIndex) {
        index++;
        moveSlider();
        updateButtons();
      }
    });
  });

  prev_3.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (index > 0) {
        index--;
        moveSlider();
        updateButtons();
      }
    });
  });

  // 👉 initial state
  updateButtons();
}

slider_1();
slider_2();
slider_3();
