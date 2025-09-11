import React from "react";
import MinusIcon from "../../assets/icons/MinusIcon";
import PlusIcon from "../../assets/icons/PlusIcon";
import Xicon from "../../assets/icons/Xicon";
import Removeicon from "../../assets/icons/RemoveIcon";

function ShopCart() {
  return (
    <>
      <div className="header-bottom">
        <div className="backimg-wrap">
          <div className="header-bottom__wrap">
            <div className="container">
              <div className="content-wrap-bottom">
                <h1 className="recipes-header-title">Shopping Cart</h1>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="shop-cart">
          <h1 className="shop-cart-title">My Shopping Cart</h1>
          <div className="shop-cart-wrap">
            <div className="shop-cart-products">
              <div className="products-table-header">
                <h2 className="product-title header-titles">product</h2>
                <h2 className="kg-title header-titles">kg</h2>
                <h2 className="price-title header-titles">price</h2>
                <h2 className="quantity-title header-titles">quantity</h2>
                <h2 className="subtotal-title header-titles">subtotal</h2>
              </div>
              <div className="product-table-main">
                <div className="product-list">
                  <div className="product-img-name">
                    <img src="/capsicumgreen.png" alt="img" />
                    <h2 className="product-name">Green Capsicum</h2>
                  </div>
                  <p className="product-kg">&nbsp;</p>
                  <p className="product-price">$14.00</p>
                  <div className="product-quantity">
                    <button className="decrement-btn">
                      <MinusIcon />
                    </button>
                    <p className="product-count">5</p>
                    <button className="increment-btn">
                      <PlusIcon />
                    </button>
                  </div>
                  <p className="product-subtotal">$70.00</p>
                  <button className="remove-btn">
                    <Removeicon width="22px" height="22px" />
                  </button>
                </div>
                <div className="product-list">
                  <div className="product-img-name">
                    <img src="/capsicumred.png" alt="img" />
                    <h2 className="product-name">Red Capsicum</h2>
                  </div>
                  <p className="product-kg">&nbsp;</p>
                  <p className="product-price">$14.00</p>
                  <div className="product-quantity">
                    <button className="decrement-btn">
                      <MinusIcon />
                    </button>
                    <p className="product-count">1</p>
                    <button className="increment-btn">
                      <PlusIcon />
                    </button>
                  </div>
                  <p className="product-subtotal">$14.00</p>
                  <button className="remove-btn">
                    <Removeicon />
                  </button>
                </div>
              </div>
              <div className="product-table-footer">
                <button className="return-shop">Return to shop</button>
                <button className="update-cart">Update Cart</button>
              </div>
            </div>
            <div className="shop-cart-total-price">
              <h2 className="total-price-title">Cart Total</h2>
              <div className="prices">
                <div className="cart-subtotal">
                  <p className="subtotal-text">Subtotal:</p>
                  <p className="subtotal-price">$84.00</p>
                </div>
                <div className="cart-shipping">
                  <p className="shipping-text">Shipping:</p>
                  <p className="shipping-price">Free</p>
                </div>
                <div className="cart-total">
                  <p className="total-text">Total:</p>
                  <p className="total-price">$84.00</p>
                </div>
              </div>
              <button className="checkout-btn">Proceed to checkout</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ShopCart;
