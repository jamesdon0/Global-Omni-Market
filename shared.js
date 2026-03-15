// ── SHARED DATA ──
const PRODUCTS = [
  {id:1,name:"iPhone 13 Pro Max 256GB",price:92000,originalPrice:105000,location:"Nairobi CBD",cat:"Electronics",icon:"📱",badge:"Hot",seller:"TechHub Kenya",sellerId:1,rating:4.8,reviews:34,desc:"Excellent condition, 85% battery health. Comes with original box and charger. Minor scratches on the back.",verified:true},
  {id:2,name:"Toyota Vitz 2018 KDK",price:780000,originalPrice:850000,location:"Westlands",cat:"Vehicles",icon:"🚗",badge:"Boosted",seller:"Auto Masters KE",sellerId:2,rating:4.6,reviews:12,desc:"Well maintained, full service history. New tyres, clean interior. 2018 model, auto transmission.",verified:true},
  {id:3,name:"MacBook Air M2 2023",price:135000,originalPrice:null,location:"Kilimani",cat:"Electronics",icon:"💻",badge:"",seller:"James Waweru",sellerId:3,rating:4.9,reviews:8,desc:"Barely used, 3 months old. 8GB RAM, 256GB SSD. Comes with original charger and box.",verified:false},
  {id:4,name:"2BR Apartment — Kilimani",price:35000,originalPrice:null,location:"Kilimani",cat:"Property",icon:"🏠",badge:"New",seller:"Prime Property KE",sellerId:4,rating:4.7,reviews:22,desc:"Spacious 2-bedroom apartment. Master en-suite, DSQ, parking, borehole water. Available immediately.",verified:true},
  {id:5,name:"Samsung 55\" 4K Smart TV",price:58000,originalPrice:72000,location:"Mombasa Road",cat:"Electronics",icon:"📺",badge:"Hot",seller:"ElecZone",sellerId:5,rating:4.5,reviews:19,desc:"Brand new in box, Samsung AU7000 series. 4K UHD, HDR, built-in Netflix and YouTube.",verified:true},
  {id:6,name:"Designer Leather Sofa Set",price:42000,originalPrice:null,location:"Karen",cat:"Furniture",icon:"🛋️",badge:"",seller:"Home Luxe",sellerId:6,rating:4.3,reviews:7,desc:"Genuine leather 7-seater sofa set. Light brown, very comfortable. 2 years old, good condition.",verified:false},
  {id:7,name:"Mitsubishi Pajero 2016",price:2450000,originalPrice:2600000,location:"Lavington",cat:"Vehicles",icon:"🚙",badge:"Boosted",seller:"VIP Motors",sellerId:2,rating:4.8,reviews:5,desc:"2016 Mitsubishi Pajero V8. Full options, sunroof, leather seats. KBZ reg, insurance valid.",verified:true},
  {id:8,name:"Canon EOS R50 Camera Kit",price:89000,originalPrice:null,location:"Upperhill",cat:"Electronics",icon:"📷",badge:"",seller:"CameraWorld KE",sellerId:7,rating:4.9,reviews:14,desc:"Mirrorless camera with 18-45mm kit lens. Perfect for photography and videography. New condition.",verified:true},
  {id:9,name:"Nike Air Max 270 — Size 43",price:6500,originalPrice:9000,location:"CBD",cat:"Fashion",icon:"👟",badge:"",seller:"SneakerHeadKE",sellerId:8,rating:4.4,reviews:31,desc:"Original Nike Air Max 270. Size 43 EU. Only worn twice. Comes with original box.",verified:false},
  {id:10,name:"KitchenAid Stand Mixer",price:28000,originalPrice:null,location:"Westlands",cat:"Appliances",icon:"🍳",badge:"New",seller:"BakeWell KE",sellerId:9,rating:4.7,reviews:9,desc:"Brand new KitchenAid Artisan 5Qt. Red colour. Perfect for baking enthusiasts.",verified:true},
  {id:11,name:"HP EliteBook 840 G8",price:75000,originalPrice:88000,location:"Upper Hill",cat:"Electronics",icon:"💻",badge:"",seller:"OfficeGear KE",sellerId:5,rating:4.6,reviews:16,desc:"i7-11th gen, 16GB RAM, 512GB SSD. 14\" FHD display. Great for business use.",verified:true},
  {id:12,name:"Acoustic Guitar — Yamaha F310",price:12000,originalPrice:null,location:"Ngong Road",cat:"Music",icon:"🎸",badge:"",seller:"MusicHub KE",sellerId:10,rating:4.5,reviews:6,desc:"Great beginner guitar. Comes with bag, tuner and extra strings. Minor pick marks.",verified:false},
];

const CATEGORIES = ["All","Electronics","Vehicles","Property","Fashion","Furniture","Appliances","Music","Pets","Beauty"];

// ── CART ──
function getCart(){return JSON.parse(localStorage.getItem('omni_cart')||'[]');}
function saveCart(c){localStorage.setItem('omni_cart',JSON.stringify(c));}
function addToCart(id){
  const cart=getCart();
  if(!cart.find(i=>i.id===id)){cart.push({id,qty:1});saveCart(cart);showToast('Added to wishlist! ❤️','success');}
  else showToast('Already in wishlist','error');
  updateCartCount();
}
function updateCartCount(){
  document.querySelectorAll('.cart-count').forEach(el=>el.textContent=getCart().length);
}

// ── TOAST ──
function showToast(msg,type='success'){
  let t=document.querySelector('.toast');
  if(!t){t=document.createElement('div');t.className='toast';document.body.appendChild(t);}
  t.textContent=msg;t.className=`toast ${type}`;
  setTimeout(()=>t.classList.add('show'),10);
  setTimeout(()=>t.classList.remove('show'),3000);
}

// ── MODAL ──
function openModal(id){document.getElementById(id).classList.add('open');}
function closeModal(id){document.getElementById(id).classList.remove('open');}

// ── FORMAT ──
function fmt(n){return 'KES '+Number(n).toLocaleString();}

document.addEventListener('DOMContentLoaded',()=>{
  updateCartCount();
});
