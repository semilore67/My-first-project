let cart = [];
const url = "https://dummyjson.com/products";
const container = document.getElementById("product");
fetch(url).then(response => response.json()).then(data =>{
    console.log("the data ", data);
    data.products.forEach(product => {
        const div = document.createElement("div");
        div.classList.add("product");
div.innerHTML = `<img src= "${product.images[0]}"
<h3>${product.title}<h3>
<p>${product.description.substring(0, 60)}</p>
<span>£${product.price}</span> 
<div class="details-container">
<button class="details-btn" onclick=viewDetails(${product.id})>View Details</button>
<button class="add-btn" onclick="addToCart(${product.id}, '${product.title}', ${product.price})">Add To Cart</button>
</div>
`;

container.appendChild(div);
    });    
    })
    
    function openModal (id) {
        document.getElementById(id).style.display = "flex";
    }

function closeModal (id) {
        document.getElementById(id).style.display = "none";
    }

    function viewDetails(id) {
        fetch (`https://dummyjson.com/products/${id}`) .then(response => response.json())
        .then(product =>  {
        
            document.getElementById('modalTitle').textContent = product.title;
          document.getElementById('modalImage').src = product.images[0];
          document.getElementById('modalDesc').textContent = product.description;
          document.getElementById('modalPrice').textContent = product.price;
          openModal('detailsModal');
        });
      }
    
    
        function addToCart(id, title, price) {
cart.push({id, title, price}),
updateCart();
  }
 function removeFromCart(index) {
      cart.splice(index, 1);
      updateCart();
    }

function updateCart() {
      const cartItems = document.getElementById('cartItems');
      const totalSpan = document.getElementById('total');
      const cartCount = document.getElementById('cartCount');
      cartItems.innerHTML = '';
      let total = 0;
      cart.forEach((item, index) => {
        total += item.price;
        const li = document.createElement('li');
        li.innerHTML = `
          ${item.title} - $${item.price}
          <button class="remove-btn" onclick="removeFromCart(${index})">X</button>
        `;
        cartItems.appendChild(li);
      });
      totalSpan.textContent = total.toFixed(2);
      cartCount.textContent = cart.length;
    }
    
    function openCartModal(){
        openModal('cartModal')
    }

    function openPaymentModal(){
      if(cart.length === 0){
         alert('cart is empty'); return;
      }
        
          cart = [];
      updateCart();
      closeModal('cartModal');
      openModal('paymentModal');
    
    }
    
    

















































































































































































































































































































































