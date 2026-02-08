let img = ['img/9.jpg','img/2.jpg','img/3.jpg','img/4.jpg','img/5.jpg','img/6.jpg','img/7.jpg','img/8.jpg','img/9.jpg'];
let index = 0;
const card = document.getElementById("card");
const dots = document.querySelectorAll(".dot");
function render(direction = null) {
  if (direction === "left") {
    card.classList.add("slide-left");
  } 
  else if (direction === "right") {
    card.classList.add("slide-right");
  }
  setTimeout(() => {
    card.innerHTML = `
      <div class="img">
        <img src="${img[index]}" alt="">
      </div>
      <div class="text">
        <h4>$1,291,000</h4>
        <p>5232 California Fake, Ave. 21BC</p>
        <h2>California, USA</h2>
        <i class="fa-solid fa-bed"></i> <span>2 beds</span>
        <i class="fa-solid fa-bath"></i> <span>2 baths</span>
        <br>
        <a href="#">See details</a>
      </div>
    `;
    dots.forEach(dot => dot.classList.remove("active"));
    if (dots[index]) dots[index].classList.add("active");
    card.classList.remove("slide-left", "slide-right");
  }, 300);
}
function next() {
  index++;
  if (index === img.length) index = 0;
  render("left");
}
function prev() {
  index--;
  if (index < 0) index = img.length - 1;
  render("right");
}

render();
