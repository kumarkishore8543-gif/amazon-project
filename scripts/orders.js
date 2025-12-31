import {cart} from '../data/cart.js';
import { products,getProduct } from '../data/product.js';
import { renderPaymentSummary,myOrdersCart } from './checkout/paymentSummary.js';
import dayjs from 'https://unpkg.com/dayjs@1.11.10/esm/index.js';
import {getDeliveryOption } from '../data/deliveryOptions.js';
import { formatCurrency } from './utils/money.js';

let orderSummaryHTML = '';
let myOrders = myOrdersCart();
console.log(myOrders);
myOrders.forEach((orderedItem) => {
   
   const productId1 = myOrders[0][0].productId;
   let myMatchingProduct1 = getProduct(productId1);
   console.log(myOrders[0][0].productId);
   const productQuantity1 = myOrders[0][0].quantity;
   console.log(productQuantity1);

   const productId2 = myOrders[0][1].productId;
   let myMatchingProduct2 = getProduct(productId2);
   console.log(myOrders[0][1].productId);
   const productQuantity2 = myOrders[0][1].quantity;
   console.log(productQuantity2);

   const today = dayjs();
    let deliveryDay = today.add(7, 'days');
    if(orderedItem.deliveryOptionId === 1){
        deliveryDay = today.add(7, 'days');
    } else if(orderedItem.deliveryOptionId === 2){
        deliveryDay = today.add(3, 'days');
    } else if(orderedItem.deliveryOptionId === 3){
        deliveryDay = today.add(1, 'days');
    };

    let productPriceCents = 0;
    let shippingPriceCents = 0;
    let orderedQuantity = 0;

    orderedItem.forEach((item) =>{
        const product = getProduct(item.productId)
        productPriceCents += product.priceCents * item.quantity;

        const deliveryOption = getDeliveryOption(item.deliveryOptionId);
        shippingPriceCents += deliveryOption.priceCents ;
    });

    const totalBeforeTaxCents = productPriceCents + shippingPriceCents;
    const taxCents = totalBeforeTaxCents * 0.1;
    const totalCents = totalBeforeTaxCents + taxCents;

    //let productImage = orderedItem.image;
    /*products.forEach((productDetails) =>{
        if(productDetails.id === orderedItem.productId){
          productImage = productDetails.image;
          console.log(productImage);
        };
    }); */


    orderSummaryHTML += `
        <div class="order-container js-order-container">
          
          <div class="order-header">
            <div class="order-header-left-section">
              <div class="order-date">
                <div class="order-header-label">Order Placed:</div>
                <div>${deliveryDay.format('dddd, MMMM D')}</div>
              </div>
              <div class="order-total">
                <div class="order-header-label">Total:</div>
                <div>$${formatCurrency(totalCents)}</div>
              </div>
            </div>

            <div class="order-header-right-section">
              <div class="order-header-label">Order ID:</div>
              <div>27cba69d-4c3d-4098-b42d-ac7fa62b7664</div>
            </div>
          </div>

          <div class="order-details-grid">
            <div class="product-image-container">
              <img src="${myMatchingProduct1.image}">
            </div>

            <div class="product-details">
              <div class="product-name">
                ${myMatchingProduct1.name}
              </div>
              <div class="product-delivery-date">
                Arriving on: ${deliveryDay.format('MMMM D')}
              </div>
              <div class="product-quantity">
                Quantity: ${productQuantity1}
              </div>
              <button class="buy-again-button button-primary">
                <img class="buy-again-icon" src="images/icons/buy-again.png">
                <span class="buy-again-message">Buy it again</span>
              </button>
            </div>

            <div class="product-actions">
              <a href="tracking.html">
                <button class="track-package-button button-secondary">
                  Track package
                </button>
              </a>
            </div>

            <div class="product-image-container">
              <img src="${myMatchingProduct2.image}">
            </div>

            <div class="product-details">
              <div class="product-name">
                ${myMatchingProduct2.name}
              </div>
              <div class="product-delivery-date">
                Arriving on: ${deliveryDay.format('MMMM D')}
              </div>
              <div class="product-quantity">
                Quantity: ${productQuantity2}
              </div>
              <button class="buy-again-button button-primary">
                <img class="buy-again-icon" src="images/icons/buy-again.png">
                <span class="buy-again-message">Buy it again</span>
              </button>
            </div>

            <div class="product-actions">
              <a href="tracking.html">
                <button class="track-package-button button-secondary">
                  Track package
                </button>
              </a>
            </div>
          </div>
        </div>
    `;

    document.querySelector('.js-order-grid')
        .innerHTML = orderSummaryHTML;
});


