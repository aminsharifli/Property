let icons = ['<i class="fa-regular fa-house"></i>','<i class="fa-regular fa-building"></i>','<i class="fa-regular fa-user"></i>','<i class="fa-solid fa-warehouse"></i>'];
let boxs = document.getElementById('boxs')
for(let i = 0 ; i < icons.length ; i++){
    boxs.innerHTML += `
                <div class="box">
                    ${icons[i]}
                    <h1>Our Properties</h1>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptates, accusamus.</p>
                    <a href="">Learn More</a>
                    <hr id="smal">
                </div>
    `
}