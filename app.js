const cars = [
    { name: "Bugatti Chiron", price: 3200000, disp: "$3200000", img: "https://st2.depositphotos.com/1549233/8699/i/450/depositphotos_86994960-stock-photo-frankfurt-sept-2015-bugatti-chiron.jpg" },
    { name: "Ferrari SF90", price: 512000, disp: "$512000", img: "https://hips.hearstapps.com/hmg-prod/images/2024-ferrari-sf90-xx-stradale-109-654a668fc71a3.jpg?crop=0.582xw:0.490xh;0.204xw,0.373xh&resize=2048:*" },
    { name: "Lamborghini Revuelto", price: 608000, disp: "$608000", img: "https://jetcar24.ru/wp-content/uploads/2025/12/ffb86b1cd04885087f1b21a3bb406e58.jpg" },
    { name: "Porsche GT3 RS", price: 223000, disp: "$223000", img: "https://greats.gallery/upload/resize_cache/iblock/52c/730_547_2/y4o5978mfnrz7xtl393tkco6h6xy6n4b.jpg" },
    { name: "McLaren 750S", price: 324000, disp: "$324000", img: "https://carexpert.ru/img/foto800/mclaren/mclaren72157.jpg" },
    { name: "Audi R8 V10", price: 210000, disp: "$210000", img: "https://avtorinok.ru/cache/storage/photo/pics/audi/r8-v10/193470-gthumb-gwdata1200-ghdata1000-gfitdatamax.jpg" },
    { name: "Nissan GT-R", price: 215000, disp: "$215000",img: "https://t4.ftcdn.net/jpg/05/10/67/55/360_F_510675519_ZHwuiXeF7ZSewpNeUXRva8C8MRv8CkOH.jpg" },
    { name: "Ford GT", price: 500000, disp: "$500000", img: "https://driff.ru/img/cat/ford/1363_1.jpg" },
    { name: "BMW M8 Comp", price: 135000, disp: "$135000", img: "https://s.auto.drom.ru/i24238/c/photos/fullsize/bmw/m8/bmw_m8_920697.jpg" },
    { name: "AMG GT Black", price: 325000, disp: "$325000", img: "https://autoreview.ru/images/Article/1705/Article_170511_860_575.jpg" },
    { name: "Aston Martin", price: 335000, disp: "$335000", img: "https://autoreview.ru/images/Article/1755/Article_175592_860_575.jpg" },
    { name: "Corvette C8", price: 105000, disp: "$105000", img: "https://cheviplus.ru/media/articles_images/hmjngfdsa.jpg" },
    { name: "Maserati MC20", price: 215000, disp: "$215000", img: "https://i.redd.it/the-maserati-mc20-is-such-an-underrated-supercar-v0-qsy80hwntome1.jpg?width=3839&format=pjpg&auto=webp&s=4247984d4a4b9b6049e0e1742aacd8e518dced1b" },
    { name: "Lotus Emira", price: 96000, disp: "$96000", img: "https://images.drive.ru/i/0/60e5d557259ca162a7a3f393.jpg" },
    { name: "Hellcat Redeye", price: 85000, disp: "$85000", img: "https://carsdb.ru/super/cars/dodge_challenger_hellcat_redeye-923/photo.jpg" },
    { name: "Toyota Supra", price: 56000, disp: "$56000", img: "https://images.pexels.com/photos/13627440/pexels-photo-13627440.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500" },
    { name: "Jesko Absolut", price: 3400000, disp: "$3400000", img: "https://www.a777aa77.ru/koenigsegg/2020-koenigsegg-jesko-11.jpg" },
    { name: "Pagani Utopia", price: 2500000, disp: "$2500000", img: "https://www.topgear.com/sites/default/files/cars-car/image/2024/04/1%20Pagani%20Utopia%20review%202024.jpg" },
    { name: "Lexus LFA", price: 900000, disp: "$900000", img: "https://lexus.drive.place/images/lexus/lexus_lfa_i_coupe_5.jpg" },
    { name: "Rimac Nevera", price: 2200000, disp: "$2200000", img: "https://moscowteslaclub.ru/upload/resize_cache/iblock/80e/964_542_2/e9dtm7e7iyjy3tun3dtqp6j0x04r280x.JPG" }
];

const carList = document.getElementById('car-list');

function render(data) {
    carList.innerHTML = data.map(car => `
        <div class="car-card">
            <img src="${car.img}" onclick="openImg('${car.img}', '${car.name}')">
            <div class="car-info">
                <h3>${car.name}</h3>
                <span class="price">${car.disp}</span>
                <button class="buy-btn" onclick="alert('${car.name} заказы кабыл алынды!')">Заказ берүү</button>
            </div>
        </div>
    `).join('');
}

function openImg(s, n) { 
    document.getElementById('modal').style.display = "block";
    document.getElementById('modalImg').src = s;
}

function closeModal() { document.getElementById('modal').style.display = "none"; }

document.getElementById('searchInput').oninput = (e) => {
    render(cars.filter(c => c.name.toLowerCase().includes(e.target.value.toLowerCase())));
};

document.getElementById('sortSelect').onchange = (e) => {
    let s = [...cars];
    if(e.target.value === 'low') s.sort((a,b) => a.price - b.price);
    if(e.target.value === 'high') s.sort((a,b) => b.price - a.price);
    render(s);
};

document.getElementById('theme-toggle').onclick = () => document.body.classList.toggle('light-theme');

window.onload = () => render(cars);

// -----------------------------------------------------------
const horses = [
  {name:"", breed:"Tayota Land Cruiser 300 ", price:120000, img:"https://scene7.toyota.eu/is/image/toyotaeurope/LCV0003a_22:Large-Landscape?ts=0&resMode=sharp2&op_usm=1.75,0.3,2,0&fmt=png-alpha"},
  {name:"", breed:"Lexus LX 600", price:130000, img:"https://www.thedrive.com/wp-content/uploads/2023/09/12/2023-lexus-lx600-4.jpg?quality=85"},
  {name:"", breed:"Mercedes-Benz G-Class", price:150000, img:"https://hips.hearstapps.com/hmg-prod/images/2025-mercedes-benz-g550-174-67d300d314cb6.jpg?crop=0.694xw:0.587xh;0.131xw,0.236xh&resize=1200:*"},
  {name:"", breed:"BMW X7", price:100000, img:"https://avatars.mds.yandex.net/get-verba/1030388/2a000001806f6227893f54dc807c242dfe87/cattouchretcr"},
  {name:"", breed:"Range Rover", price:140000, img:"https://www.motorbeam.com/wp-content/uploads/Land-Rover-Range-Rover-India.jpg"},
  {name:"", breed:"Tayota Prado", price:70000, img:"https://toyota.com.ua/assets/cache_image/qnews/prado-5-800x948_800x948_1b6.jpg.webp"},
  {name:"", breed:"Kia Mohave", price:55000, img:"https://www.cnet.com/a/img/resize/bb29d973d6cd7dc254eefbac398fe189c9c98f32/hub/2019/03/28/41601907-c265-4519-8910-0f124dd4cfdb/kia-mohave-masterpiece-concept-1.jpg?auto=webp&width=1200"},
  {name:"", breed:"Hyundai Palisade", price:50000, img:"https://img5.lalafo.com/i/posters/api_webp/09/d2/72/eab4da5297666458673c816531.webp"},
  {name:"", breed:"Chevrolet Tahoe", price:75000, img:"https://chevrolet.uz/assets/images/new-car/colors/3.png"},
  {name:"", breed:"Nissan Patrol", price:85000, img:"https://avatars.mds.yandex.net/get-verba/1672712/2a00000191c08936a6a714e40c49d52c128a/cattouchretcr"},
  {name:"", breed:"Mitsubishi Pajero", price:45000, img:"https://baycitymitsubishi.co.nz/wp-content/uploads/2024/07/2024-Mitsubishi-Pajero-Sport-VRX.jpg"},
  {name:"", breed:"Jeep Wrangler", price:60000, img:"https://media.ed.edmunds-media.com/jeep/wrangler/2025/oem/2025_jeep_wrangler_convertible-suv_rubicon-x_fq_oem_1_1600.jpg"},
  {name:"", breed:"Ford Explorer", price:55000, img:"https://media.ed.edmunds-media.com/ford/explorer/2026/oem/2026_ford_explorer_4dr-suv_platinum_fq_oem_1_1600.jpg"},
  {name:"", breed:"Volkswagen Touareg", price:65000, img:"https://autoreview.ru/images/Article/1742/Article_174254_860_575.jpg"},
  {name:"", breed:"Audi Q7", price:80000, img:"https://avatars.mds.yandex.net/get-verba/937147/2a0000018de718da81f4b24822cd686044e2/cattouchretcr"},
  {name:"", breed:"Honda  Pilot", price:50000, img:"https://www.edmunds.com/assets/m/cs/cms/472f723e-0d2e-42b5-af66-4f4a60bf0367/2026-honda-pilot-elite-01-f34.jpg"},
  {name:"", breed:"Subaru Forester", price:40000, img:"https://www.topgear.com/sites/default/files/2025/02/1%20Subaru%20Forester%20review%202025%20UK.jpg"},
  {name:"", breed:"Mazda CX-9", price:45000, img:"https://hips.hearstapps.com/hmg-prod/images/2020-mazda-cx-9-signature-awd-280-1580783934.jpg?crop=0.775xw:0.653xh;0,0.347xh&resize=2048:*"},
  {name:"", breed:"Changan CS95", price:40000, img:"https://www.avtogermes.ru/images/models/exterior/changan-cs95-i-restajling-2-eksterer.4447a288f8d9e71d23facf82660873be_w1200.jpg"},
  {name:"", breed:"Haval H9", price:45000, img:"https://image-server.autospot.ru/images/1/0/2/2/1/9/19539845/origin/19539845.png"},
];
const container = document.getElementById("horses-container");
const cartItems = document.getElementById("cart-items");
const totalEI = document.getElementById("total");
const horseSound = document.getElementById("horse-sound");
let cart = [];

horses.forEach(horse => {
  const card = document.createElement("div");
  card.classList.add("horse-card");
  card.innerHTML = `
    <img src="${horse.img}" alt="${horse.name}">
    <div class="info">
      <h2>${horse.name}</h2>
      <p>маркасы: ${horse.breed}</p>
      <p class="price">$${horse.price}</p>
      <button>Сатып алуу</button>
    </div>
  `;
  card.querySelector("button").addEventListener("click", () => {
    cart.push(horse);
    updateCart();
    horseSound.currentTime = 0;
    horseSound.play();
  });
  container.appendChild(card);
});

function updateCart(){
  cartItems.innerHTML="";
  let total=0;
  cart.forEach(item=>{
    const li=document.createElement("li");
    li.textContent=`${item.name} - $${item.price}`;
    cartItems.appendChild(li);
    total+=item.price;
  });
  totalEl.textContent=total;
}

// PayPal Checkout
paypal.Buttons({
  createOrder: function(data, actions){
    return actions.order.create({purchase_units:[{amount:{value:totalEl.textContent}}]});
  },
  onApprove: function(data, actions){
    return actions.order.capture().then(function(details){
      alert('Төлөм ийгиликтүү болду, рахмат '+details.payer.name.given_name+'!');
      cart=[];
      updateCart();
    });
  }
}).render('#paypal-button-container');
// Local cars (сакталуучу)
let savedCars = JSON.parse(localStorage.getItem("cars")) || [];

if (savedCars.length > 0) {
  cars.push(...savedCars);
}

function addCar() {
  const name = document.getElementById("car-name").value;
  const price = document.getElementById("car-price").value;
  const img = document.getElementById("car-img").value;

  if (!name || !price || !img) {
    alert("Толтур!");
    return;
  }

  const newCar = { name, price: Number(price), img };

  cars.push(newCar);
  savedCars.push(newCar);

  localStorage.setItem("cars", JSON.stringify(savedCars));

  renderCars();

  alert("Кошулду 🚗");
}
function openAuth() { document.getElementById('authModal').style.display = 'block'; }
function closeAuth() { document.getElementById('authModal').style.display = 'none'; }

let isLogin = true;
function toggleAuth() {
    const title = document.getElementById('modalTitle');
    const p = event.target;
    if(isLogin) {
        title.innerText = "Катталуу";
        p.innerText = "Аккаунтуңуз барбы? Кирүү";
        isLogin = false;
    } else {
        title.innerText = "Кирүү";
        p.innerText = "Аккаунт жокпу? Катталуу";
        isLogin = true;
    }
}
// Баскычты таап алабыз
const authBtn = document.querySelector('.main-auth-btn') || document.querySelector('.modal-content button');

if (authBtn) {
    authBtn.addEventListener('click', () => {
        const email = document.querySelector('input[type="email"]').value;
        const pass = document.querySelector('input[type="password"]').value;

        if (email === "" || pass === "") {
            alert("Сураныч, бардык талааларды толтуруңуз!");
        } else {
            // Азырынча жөн гана иштегенин текшерүү үчүн:
            alert("Куттуктайбыз! Сиз ийгиликтүү кирдиңиз: " + email);
            closeAuth(); // Терезени жабуу функциясы
        }
    });
}