export let cart = JSON.parse(localStorage.getItem('cart'));
if(!cart){
  cart =  [{
    productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
    image: 'images/products/athletic-cotton-socks-6-pairs.jpg',
    quantity: 2,
    deliveryOptionId: '1'
  }, {
    productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
    image: 'images/products/adults-plain-cotton-tshirt-2-pack-teal.jpg',
    quantity: 1,
    deliveryOptionId: '2'
  }];
}

function saveToStorage(){
  localStorage.setItem('cart',JSON.stringify(cart));
};

export function addToCart(productId,cartCount,image){
  let matchingItem;
      cart.forEach((cartItem)=> {
        if(productId === cartItem.productId){
          matchingItem = cartItem;
        }
      });
      
      if(matchingItem){
        matchingItem.quantity += cartCount;
      }else{  
        cart.push({
        productId : productId,
        quantity : cartCount,
        deliveryOptionId: '2',
        images: image
        });
      };
      saveToStorage();
}

export function removeFromCart(productId){
  let newCart = [];
  cart.forEach((cartItem) =>{
    if(cartItem.productId != productId){
      newCart.push(cartItem);
    }
  });
  cart = newCart;
  saveToStorage();
};

export function updateFromCart(productId){
  let newCart = [];
  cart.forEach((cartItem) =>{
    if(cartItem.productId == productId){
      newCart.push(cartItem);
      cartItem.quantity ++;
    }
  });
  cart = newCart;
  //savaToStorage();
};

export function updateDeliveryOption(productId,deliveryOptionId){
  let matchingItem;
  cart.forEach((cartItem)=> {
    if(productId === cartItem.productId){
      matchingItem = cartItem;
    }
  });

  matchingItem.deliveryOptionId = deliveryOptionId;
  saveToStorage();
}
