const members = document.querySelector(".members");
const buttons = document.querySelectorAll(".slider button");
const dots = document.querySelector(".dots");
const people = [...members.children];
let current = 2;

function showMember(index) {
  current = (index + people.length) % people.length;
  while (members.children[2] !== people[current]) {
    members.append(members.firstElementChild);
  }
  for (let i = 0; i < people.length; i++) {
    dots.children[i].classList.toggle("active", i === current);
  }
  members.children[2].animate([{ opacity: 0.6 }, { opacity: 1 }], 250);
}

people.forEach((person, i) => {
  const dot = document.createElement("button");
  dot.setAttribute("aria-label", person.querySelector("h3").textContent);
  dot.onclick = () => showMember(i);
  dots.append(dot);
});

buttons[0].onclick = () => showMember(current - 1);
buttons[1].onclick = () => showMember(current + 1);

let start, startY;
const slider = document.querySelector(".slider");
slider.ontouchstart = (event) => {
  startY = event.touches[0].clientY;
  start = event.touches[0].clientX;
};
slider.ontouchend = (event) => {
  const distance = event.changedTouches[0].clientX - start;
  const vertical = event.changedTouches[0].clientY - startY;
  if (Math.abs(distance) > 40 && Math.abs(distance) > Math.abs(vertical)) {
    showMember(current + (distance > 0 ? 1 : -1));
  }
};
showMember(current);
