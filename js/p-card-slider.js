let photo = ['img/9.jpg','img/2.jpg','img/3.jpg'];
let Pcard = document.getElementById('Pcard')
for(let i = 0 ; i < photo.length ; i++){
    Pcard.innerHTML += `
                <div class="p-card">
                    <div class="p-img"><img src="${photo[i]}" alt=""></div>
                    <div class="p-text">
                        <h4>$1,291,000</h4>
                        <p>5232 California Fake, Ave. 21BC</p>
                        <h2>California, USA</h2>
                        <i class="fa-solid fa-bed"></i> <span>2 beds</span>
                        <i class="fa-solid fa-bath"></i> <span>2 baths</span>
                        <br>
                        <a href="">See details</a>
                    </div>
                </div>
    `
}