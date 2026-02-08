let images = ["img/bg1.jpg","img/bg2.jpg"];
let x = 0;
let slider = document.getElementById("slider");
setInterval(() => {
    x = (x + 1) % images.length;
    slider.style.backgroundImage = `url(${images[x]})`;
}, 4000);

let menubar = document.getElementById('menubar')
function openmenu() {
    if (menubar.style.left === '-100%') {
        menubar.style.left = 0
    } else {
        menubar.style.left = '-100%'
    }
}

let persons = ['../img/p1.jpg', '../img/p2.jpg', '../img/p3.jpg'];
let name = ['James Smith', 'Mike Houston' , 'Cameron Webster']
let human = document.getElementById('human')
for(let i = 0 ; i < persons.length ; i++){
    human.innerHTML += `
                <div class="p-human">
                    <div class="persons"><img src="${persons[i]}" alt=""></div>
                    <div class="stars">
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                    </div>
                    <h1>${name[i]}</h1>
                    <h3>“Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.”</h3>
                    <p>Designer, Co-founder</p>
                </div>
    `
}
let aCard = document.getElementById('aCard')
for(let i = 0 ; i < persons.length ; i++){
    aCard.innerHTML += `
                <div class="agent-card">
                        <div class="agent-img"><img src="${persons[i]}" alt="Agent"></div>
                        <h2>${name[i]}</h2>
                        <span>Real Estate Agent</span>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.Facere officiis inventore cumque tenetur laboriosam,minus culpa doloremque odio, neque molestias?</p>
                        <div class="socials">
                            <a href="#"><i class="fa-brands fa-twitter"></i></a>
                            <a href="#"><i class="fa-brands fa-facebook-f"></i></a>
                            <a href="#"><i class="fa-brands fa-linkedin-in"></i></a>
                            <a href="#"><i class="fa-brands fa-instagram"></i></a>
                        </div>
                    </div>
    `
}