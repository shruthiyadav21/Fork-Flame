/* =========================
   script.js (Part 3A)
   Login, Menu, Search,
   Categories, Wishlist
========================= */

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
let currentCategory = "all";

const menuData = [

{
name:"Margherita Pizza",
category:"Pizza",
type:"veg",
price:399,
rating:4.8,
img:"https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=600"
},

{
name:"Pepperoni Pizza",
category:"Pizza",
type:"nonveg",
price:499,
rating:4.9,
img:"https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600"
},

{
name:"Veg Burger",
category:"Burger",
type:"veg",
price:199,
rating:4.6,
img:"https://images.unsplash.com/photo-1520072959219-c595dc870360?w=600"
},

{
name:"Chicken Burger",
category:"Burger",
type:"nonveg",
price:249,
rating:4.7,
img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"
},

{
name:"Chicken Biriyani",
category:"Biriyani",
type:"nonveg",
price:299,
rating:4.9,
img:"https://images.unsplash.com/photo-1701579231349-d7459c40919d?w=600"
},

{
name:"Veg Biriyani",
category:"Biriyani",
type:"veg",
price:249,
rating:4.7,
img:"https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=600"
},

{
name:"Chocolate Cake",
category:"Dessert",
type:"veg",
price:180,
rating:4.9,
img:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600"
},

{
name:"Ice Cream",
category:"Dessert",
type:"veg",
price:120,
rating:4.8,
img:"https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600"
},

{
name:"Cold Coffee",
category:"Drinks",
type:"veg",
price:149,
rating:4.7,
img:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600"
},

{
name:"Fresh Juice",
category:"Drinks",
type:"veg",
price:129,
rating:4.8,
img:"https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=600"
}

];

/* ================= LOGIN ================= */

window.onload = function () {

    let user = localStorage.getItem("user");

    if(user){

        document.getElementById("loginPage").style.display = "none";
        document.getElementById("mainApp").style.display = "block";

        document.getElementById("userDisplay").innerHTML = "👋 " + user;

        document.getElementById("logoutBtn").style.display = "inline-block";

        loadMenu(menuData);
        updateCart();
    }

};

function login(){

    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();

    if(username=="" || password==""){

        alert("Enter Username and Password");
        return;

    }

    localStorage.setItem("user",username);

    document.getElementById("loginPage").style.display="none";
    document.getElementById("mainApp").style.display="block";

    document.getElementById("userDisplay").innerHTML="👋 " + username;

    document.getElementById("logoutBtn").style.display="inline-block";

    loadMenu(menuData);

    updateCart();

}

function logout(){

    localStorage.removeItem("user");

    localStorage.removeItem("cart");

    localStorage.removeItem("wishlist");

    location.reload();

}

/* ================= MENU ================= */

function loadMenu(food){

let menu=document.getElementById("menu");

menu.innerHTML="";

food.forEach((item,index)=>{

menu.innerHTML+=`

<div class="card">

<img src="${item.img}">

<h3>${item.name}</h3>

<p class="rating">
⭐ ${item.rating}
</p>

<p class="price">
₹${item.price}
</p>

<div style="text-align:center">

<span class="badge ${item.type}">
${item.type.toUpperCase()}
</span>

</div>

<div class="card-buttons">

<button class="addBtn"
onclick="addToCart(${index})">

Add To Cart

</button>

<button class="favBtn"
onclick="addFavourite(${index})">

❤️

</button>

</div>

</div>

`;

});

}

/* ================= SEARCH ================= */

function filterMenu(){

let keyword=document
.getElementById("search")
.value
.toLowerCase();

let filtered=menuData.filter(item=>{

let matchName=item.name
.toLowerCase()
.includes(keyword);

let matchCategory=currentCategory=="all"
|| item.category==currentCategory;

return matchName && matchCategory;

});

loadMenu(filtered);

}

/* ================= CATEGORY ================= */

function categoryFilter(category){

currentCategory=category;

if(category=="all"){

loadMenu(menuData);
return;

}

let filtered=menuData.filter(item=>item.category==category);

loadMenu(filtered);

}

/* ================= WISHLIST ================= */

function addFavourite(index){

wishlist.push(menuData[index]);

localStorage.setItem(

"wishlist",

JSON.stringify(wishlist)

);

showToast("❤️ Added To Wishlist");

}

/* ================= DARK MODE ================= */

function toggleDarkMode(){

document.body.classList.toggle("dark");

}

/* ================= TOAST ================= */

function showToast(message){

let toast=document.getElementById("toast");

toast.innerHTML=message;

toast.classList.add("show");

setTimeout(()=>{

toast.classList.remove("show");

},2000);

}

/* =========================
   script.js (Part 3B)
   Cart, Checkout, Coupon,
   PDF Bill, Local Storage
========================= */

let discount = 0;
const gstRate = 0.05;
const deliveryCharge = 40;

/* ================= CART ================= */

function addToCart(index){

    let item = menuData[index];

    let existing = cart.find(p => p.name === item.name);

    if(existing){
        existing.qty++;
    }else{
        cart.push({
            ...item,
            qty:1
        });
    }

    saveCart();
    updateCart();
    showToast("✅ Added To Cart");
}

/* ================= UPDATE CART ================= */

function updateCart(){

    let cartItems = document.getElementById("cartItems");

    cartItems.innerHTML="";

    let subtotal = 0;
    let items = 0;

    cart.forEach((item,i)=>{

        subtotal += item.price * item.qty;
        items += item.qty;

        cartItems.innerHTML += `

<div class="cart-item">

<img src="${item.img}">

<div class="cart-info">

<h4>${item.name}</h4>

<p>₹${item.price}</p>

<div class="qty">

<button onclick="changeQty(${i},-1)">-</button>

<span>${item.qty}</span>

<button onclick="changeQty(${i},1)">+</button>

</div>

<p>

Subtotal :
₹${item.price * item.qty}

</p>

</div>

<button
class="removeBtn"
onclick="removeItem(${i})">

🗑

</button>

</div>

`;

    });

    let gst = subtotal * gstRate;

    let grand =
    subtotal +
    gst +
    deliveryCharge -
    discount;

    document.getElementById("itemsTotal").innerHTML=subtotal.toFixed(2);

    document.getElementById("gst").innerHTML=gst.toFixed(2);

    document.getElementById("delivery").innerHTML=deliveryCharge;

    document.getElementById("discount").innerHTML=discount.toFixed(2);

    document.getElementById("grandTotal").innerHTML=grand.toFixed(2);

    document.getElementById("count").innerHTML=items;

}

/* ================= QUANTITY ================= */

function changeQty(index,value){

    cart[index].qty += value;

    if(cart[index].qty<=0){

        cart.splice(index,1);

    }

    saveCart();

    updateCart();

}

/* ================= REMOVE ================= */

function removeItem(index){

    cart.splice(index,1);

    saveCart();

    updateCart();

    showToast("❌ Item Removed");

}

/* ================= CART PANEL ================= */

function toggleCart(){

    document
    .getElementById("cartPanel")
    .classList
    .toggle("hidden");

}

/* ================= SAVE ================= */

function saveCart(){

    localStorage.setItem(

        "cart",

        JSON.stringify(cart)

    );

}

/* ================= COUPON ================= */

function applyCoupon(){

    let code =

    document
    .getElementById("coupon")
    .value
    .trim()
    .toUpperCase();

    let subtotal =

    cart.reduce(

        (sum,item)=>

        sum + item.price*item.qty,

        0

    );

    discount=0;

    if(code=="WELCOME10"){

        discount = subtotal*0.10;

        showToast("🎉 10% Discount");

    }

    else if(code=="STUDENT20"){

        discount = subtotal*0.20;

        showToast("🎓 Student Discount");

    }

    else if(code=="FREESHIP"){

        discount = deliveryCharge;

        showToast("🚚 Free Delivery");

    }

    else{

        showToast("❌ Invalid Coupon");

    }

    updateCart();

}

/* ================= CHECKOUT ================= */

function showCheckout(){

    document
    .getElementById("checkout")
    .classList
    .remove("hidden");

}

/* ================= ORDER ================= */

function placeOrder(){

    if(cart.length==0){

        showToast("Cart Empty");

        return;

    }

    let name =

    document
    .getElementById("custName")
    .value;

    let phone =

    document
    .getElementById("phone")
    .value;

    let address =

    document
    .getElementById("address")
    .value;

    if(name=="" || phone=="" || address==""){

        showToast("Fill Checkout Details");

        return;

    }

    showToast("🎉 Order Placed Successfully");

    cart=[];

    discount=0;

    saveCart();

    updateCart();

    document
    .getElementById("checkout")
    .classList
    .add("hidden");

}

/* ================= PDF BILL ================= */

function downloadBill(){

    if(cart.length==0){

        showToast("Cart Empty");

        return;

    }

    const { jsPDF } = window.jspdf;

    let doc = new jsPDF();

    doc.setFontSize(18);

    doc.text("The Savory Spot",20,20);

    doc.setFontSize(12);

    doc.text(

        "Date : "+new Date().toLocaleString(),

        20,

        30

    );

    let y=45;

    let subtotal=0;

    cart.forEach(item=>{

        let cost=

        item.price*item.qty;

        subtotal+=cost;

        doc.text(

        `${item.name} x ${item.qty} = ₹${cost}`,

        20,

        y

        );

        y+=10;

    });

    let gst=subtotal*gstRate;

    let total=

    subtotal+

    gst+

    deliveryCharge-

    discount;

    y+=10;

    doc.text("Subtotal : ₹"+subtotal,20,y);

    y+=10;

    doc.text("GST : ₹"+gst.toFixed(2),20,y);

    y+=10;

    doc.text("Delivery : ₹"+deliveryCharge,20,y);

    y+=10;

    doc.text("Discount : ₹"+discount.toFixed(2),20,y);

    y+=10;

    doc.text("Grand Total : ₹"+total.toFixed(2),20,y);

    doc.save("SavorySpot_Bill.pdf");

}

/* ================= KEYBOARD SEARCH ================= */

document
.getElementById("search")
.addEventListener(

"keyup",

filterMenu

);

/* ================= END ================= */
