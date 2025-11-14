let wishlist = [];
let orders = [];


function addToWishlist(item) {
wishlist.push(item);
displayWishlist();
}


function addToOrders(item) {
orders.push(item);
displayOrders();
}


function displayWishlist() {
const list = document.getElementById("wishlistItems");
list.innerHTML = "";
wishlist.forEach(i => {
const li = document.createElement("li");
li.textContent = i;
list.appendChild(li);
});
}


function displayOrders() {
const list = document.getElementById("orderItems");
list.innerHTML = "";
orders.forEach(i => {
const li = document.createElement("li");
li.textContent = i;
list.appendChild(li);
});
}


function validateForm() {
let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let message = document.getElementById("message").value;


if (name === "" || email === "" || message === "") {
alert("Please fill all the fields!");
return false;
}


alert("Message sent successfully!");
return true;
}