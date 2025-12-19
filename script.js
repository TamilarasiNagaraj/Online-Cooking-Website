const slider = document.getElementById("cardScroll");

let isDown = false;
let startX;
let scrollLeft;

// MOUSE DOWN
slider.addEventListener("mousedown", (e) => {
  isDown = true;
  slider.classList.add("active");
  startX = e.pageX - slider.offsetLeft;
  scrollLeft = slider.scrollLeft;
});

// MOUSE LEAVE
slider.addEventListener("mouseleave", () => {
  isDown = false;
});

// MOUSE UP
slider.addEventListener("mouseup", () => {
  isDown = false;
});

// MOUSE MOVE
slider.addEventListener("mousemove", (e) => {
  if (!isDown) return;
  e.preventDefault();
  const x = e.pageX - slider.offsetLeft;
  const walk = (x - startX) * 2; // speed
  slider.scrollLeft = scrollLeft - walk;
});

// MOUSE WHEEL (vertical → horizontal)
slider.addEventListener("wheel", (e) => {
  e.preventDefault();
  slider.scrollLeft += e.deltaY;
}, { passive: false });

const openBtn = document.getElementById("openVideo");
const modal = document.getElementById("videoModal");
const closeBtn = document.getElementById("closeVideo");
const iframe = document.getElementById("videoFrame");

openBtn.addEventListener("click", () => {
  modal.style.display = "flex";
  iframe.src = "https://www.youtube.com/embed/cODuxAHrhrA?si=rPVZbOw9_US4VYab";
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
  iframe.src = "";
});