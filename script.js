// Waxaan isku dayeynaa inaan ka soo qaadno products hore loogu keydiyay localStorage.
// JSON.parse wuxuu u beddelaa string-ka JSON object/array JavaScript ah.
// Haddii aysan jirin wax la keydiyay, wuxuu isticmaalayaa default products-kan.
let products = JSON.parse(localStorage.getItem("products")) || [
  {id:1,name:"Luxury Hoodie",price:40,image:"https://images.unsplash.com/photo-1520975916090-3105956dac38"},
  {id:2,name:"Street Jacket",price:80,image:"https://images.unsplash.com/photo-1503342217505-b0a15ec3261c"},
  {id:3,name:"Premium T-Shirt",price:25,image:"https://images.unsplash.com/photo-1523381210434-271e8be1f52b"}
];


// Waxaan ka soo qaadeynaa cart hore loo keydiyay.
// Haddii user-ku hore wax u daray cart, wuu sii joogi doonaa xitaa hadduu page refresh sameeyo.
let cart = JSON.parse(localStorage.getItem("cart")) || [];


// Function-kan wuxuu keydiyaa products array-ga gudaha localStorage
function saveProducts(){
  // JSON.stringify wuxuu u beddelaa array-ga string si browser-ku u keydiyo
  localStorage.setItem("products",JSON.stringify(products));
}


// Function-kan wuxuu soo bandhigayaa dhammaan products-ka gudaha HTML
function displayProducts(){

  // Waxaan qabanaa div-ka leh class "products"
  let container=document.querySelector(".products");

  // Haddii page-kan uusan lahayn .products (tusaale cart page),
  // function-ku wuu istaagayaa si error uusan u dhicin
  if(!container) return;

  // Waxaan nadiifineynaa content-kii hore
  container.innerHTML="";

  // Waxaan ku wareegeynaa product kasta
  products.forEach(p=>{

    // Waxaan ku daraynaa HTML card cusub
    container.innerHTML+=`
    <div class="card">
      <img src="${p.image}">
      <div class="card-content">
        <h3>${p.name}</h3>
        <p>$${p.price}</p>
        <button class="btn" onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    </div>`;
  });
}


// Marka user-ku riixo "Add to Cart"
function addToCart(id){

  // Waxaan hubineynaa in product-kan hore cart ugu jiro
  let item=cart.find(p=>p.id===id);

  // Haddii uu jiro → quantity kordhi
  if(item){
    item.qty++;
  }
  else{
    // Haddii uusan jirin → waxaan ka helnaa products list
    let product=products.find(p=>p.id===id);

    // Waxaan ku daraynaa cart anagoo ku darayna qty:1
    cart.push({...product,qty:1});
  }

  // Kadibna save garee
  saveCart();
}


// Function-kan wuxuu keydiyaa cart + cusbooneysiiyaa muuqaalka
function saveCart(){
  localStorage.setItem("cart",JSON.stringify(cart));

  // Markasta oo cart la badalo:
  displayCart();  // Soo bandhig cart cusub
  updateCount();  // Cusbooneysii cart counter
}


// Function-kan wuxuu soo bandhigayaa cart page
function displayCart(){

  let box=document.getElementById("cart-items");

  // Haddii page-kan uusan lahayn cart-items (tusaale home page)
  if(!box) return;

  box.innerHTML="";
  let total=0;

  // Waxaan ku wareegeynaa item kasta
  cart.forEach(i=>{

    // Waxaan xisaabineynaa total price
    total+=i.price*i.qty;

    box.innerHTML+=`
    <div class="cart-item">
      ${i.name} - $${i.price} x ${i.qty}
      <div>
        <button onclick="i.qty++;saveCart()">+</button>
        <button onclick="i.qty--; 
          if(i.qty<=0){
            cart=cart.filter(p=>p.id!==${i.id});
          } 
          saveCart()">-</button>
      </div>
    </div>`;
  });

  // Waxaan ku muujineynaa total-ka
  document.getElementById("total").innerText="Total: $"+total;
}


// Function-kan wuxuu cusbooneysiiyaa tirada cart-ka ee header-ka
function updateCount(){
  let count=document.getElementById("cart-count");

  if(count){
    // reduce() wuxuu isku darayaa qty dhammaan items-ka
    count.innerText=cart.reduce((s,i)=>s+i.qty,0);
  }
}


// Marka user-ku riixo Checkout
function checkout(){

  alert("Order Confirmed Successfully! (Demo Mode)");

  // Cart waa la nadiifinayaa
  cart=[];

  saveCart();
}


// Admin-ku marka uu rabo inuu ku daro product cusub
function addProduct(){

  let newProduct={
    id:products.length+1, // ID cusub
    name:document.getElementById("name").value,
    price:Number(document.getElementById("price").value),
    image:document.getElementById("image").value
  };

  products.push(newProduct);

  saveProducts();

  alert("Product Added Successfully!");
}


// Waxaan wacnaa functions marka page-ku furmo
displayProducts();
displayCart();
updateCount();


// Toggle Dark / Light Mode

const toggle = document.getElementById("modeToggle");

// Marka toggle la beddelo
toggle.addEventListener("change", () => {

  // Waxaan ku daraynaa ama ka saaraya class light-mode body-ga
  document.body.classList.toggle("light-mode");

});
