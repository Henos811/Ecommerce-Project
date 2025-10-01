import { useState } from "react";
import { formatMoney } from "../../utils/money";
import axios from "axios";

const CartItemDetails = ({ cartItem, loadCart }) => {
  const [isQuantityUpdated, setIsQuantityUpdated] = useState(false);
  const [quantity, setQuantity] = useState(cartItem.quantity);

  const updateQuantity = async () => {
    setIsQuantityUpdated((prev) => !prev);
    if (isQuantityUpdated) {
      await axios.put(`/api/cart-items/${cartItem.productId}`, {
        quantity: Number(quantity),
      });
      await loadCart();
      setIsQuantityUpdated(false);
    }
  };

  const delteCartItem = async () => {
    await axios.delete(`/api/cart-items/${cartItem.productId}`);
    await loadCart();
  };
  return (
    <>
      <img className="product-image" src={cartItem.product.image} />

      <div className="cart-item-details">
        <div className="product-name">{cartItem.product.name}</div>
        <div className="product-price">
          {formatMoney(cartItem.product.priceCents)}
        </div>
        <div className="product-quantity">
          <span>
            Quantity:
            {isQuantityUpdated ? (
              <input
                type="text"
                className="update-quantity"
                value={quantity}
                onChange={(e) => {
                  setQuantity(e.target.value);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    updateQuantity();
                  } else if (e.key === "Escape") {
                    setIsQuantityUpdated(cartItem.quantity);
                    setIsQuantityUpdated(false);
                  }
                }}
              />
            ) : (
              <span className="quantity-label">{cartItem.quantity}</span>
            )}
          </span>
          <span
            className="update-quantity-link link-primary"
            onClick={updateQuantity}
          >
            Update
          </span>
          <span
            className="delete-quantity-link link-primary"
            onClick={delteCartItem}
          >
            Delete
          </span>
        </div>
      </div>
    </>
  );
};

export default CartItemDetails;
