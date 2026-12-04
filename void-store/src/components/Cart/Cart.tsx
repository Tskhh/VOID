import { useState } from 'react';
import { useShopStore } from '../../store/useShopStore';
import './Cart.css';

function Cart() {
  const cart = useShopStore((state) => state.cart);
  const isCartOpen = useShopStore((state) => state.isCartOpen);
  const toggleCart = useShopStore((state) => state.toggleCart);
  const removeFromCart = useShopStore((state) => state.removeFromCart);
  const changeQuantity = useShopStore((state) => state.changeQuantity);
  const clearCart = useShopStore(
    (state) => state.clearCart
  );

  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleCheckout = () => {
    if (cart.length === 0) return;

    clearCart();
    setOrderPlaced(true);
  };

  const handleClose = () => {
    setOrderPlaced(false);
    toggleCart();
  }

  const total = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const count = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  if (!isCartOpen) return null;

  

  if (orderPlaced) {
  return (
    <div
      className="cart-overlay"
      onClick={handleClose}
    >
      <aside
        className="cart-panel"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="order-success">
          <span className="order-icon">✓</span>

          <h2>ORDER CONFIRMED.</h2>

          <p>
            Thank you for choosing VOID.
          </p>

          <button
            className="cart-checkout"
            onClick={handleClose}
          >
            CONTINUE SHOPPING
          </button>
        </div>
      </aside>
    </div>
  );
}

  return (
    <div className="cart-overlay" onClick={toggleCart}>
      <aside
        className="cart-panel"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="cart-header">
          <h2>YOUR BAG ({count})</h2>
          <button onClick={toggleCart}>×</button>
        </div>

        <div className="cart-items">
          {cart.length === 0 && (
            <p className="cart-empty">
              Your bag is empty.
            </p>
          )}

          {cart.map((item) => (
            <div
              className="cart-item"
              key={`${item.product.id}-${item.size}`}
            >
              <div
                className="cart-color"
                style={{
                  backgroundColor: item.product.color
                }}
              />

              <div className="cart-info">
                <h3>{item.product.name}</h3>
                <p>Size: {item.size}</p>
                <p>
                  {(item.product.price * item.quantity)
                    .toLocaleString('ru-RU')} ₽
                </p>

                <div className="cart-quantity">
                  <button
                    onClick={() =>
                      changeQuantity(
                        item.product.id,
                        item.size,
                        -1
                      )
                    }
                  >
                    −
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      changeQuantity(
                        item.product.id,
                        item.size,
                        1
                      )
                    }
                  >
                    +
                  </button>
                </div>

                <button
                  className="cart-remove"
                  onClick={() =>
                    removeFromCart(
                      item.product.id,
                      item.size
                    )
                  }
                >
                  REMOVE
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-footer">
          <div className="cart-total">
            <span>SUBTOTAL</span>
            <strong>
              {total.toLocaleString('ru-RU')} ₽
            </strong>
          </div>

          <button className="cart-checkout" disabled={cart.length === 0}
          onClick={handleCheckout}>
            CHECKOUT
          </button>
        </div>
      </aside>
    </div>
  );
}

export default Cart;