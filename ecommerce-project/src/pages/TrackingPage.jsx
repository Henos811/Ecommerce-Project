import { useEffect, useState } from "react";
import Header from "../components/Header";
import "./TrackingPage.css";
import { useParams } from "react-router";
import axios from "axios";
import dayjs from "dayjs";

const Tracking = ({ cart }) => {
  const [order, setOrder] = useState(null);
  const { orderId, productId } = useParams();
  useEffect(() => {
    const fetchTrackingData = async () => {
      const response = await axios.get(
        `/api/orders/${orderId}?expand=products`
      );
      setOrder(response.data);
    };
    fetchTrackingData();
  }, [orderId]);

  if (!order) {
    return null;
  }

  const orderProduct = order.products.find((orderProduct) => {
    return orderProduct.productId === productId;
  });

  const totalDeliveryTimeMs =
    orderProduct.estimatedDeliveryTimeMs - order.orderTimeMs;
  const timePassedMs = totalDeliveryTimeMs * 1

  let deliveryPercent = (timePassedMs / totalDeliveryTimeMs) * 100;
  if (deliveryPercent > 100) {
    deliveryPercent = 100;
  }
  let isPreparing = null;
  let isShipped = null;
  let isDelivered = null;

  if (deliveryPercent < 33) {
    isPreparing = deliveryPercent;
  } else if (deliveryPercent >= 33 && deliveryPercent < 100) {
    isShipped = deliveryPercent;
  } else if (deliveryPercent === 100) {
    isDelivered = deliveryPercent;
  }
  return (
    <>
      <title>Tracking</title>
      <link rel="icon" type="image/svg+xml" href="/tracking-favicon.png" />
      <Header cart={cart} />
      <div className="tracking-page">
        <div className="order-tracking">
          <a className="back-to-orders-link link-primary" href="/orders">
            View all orders{" "}
          </a>

          <div className="delivery-date">
            {deliveryPercent == 100 ? "Delivered On" : "Arriving On"}{" "}
            {dayjs(orderProduct.estimatedDeliveryTimeMs).format("dddd, MMMM D")}
          </div>

          <div className="product-info">
            Black and Gray Athletic Cotton Socks - 6 Pairs
            {orderProduct.product.name}
          </div>

          <div className="product-info">Quantity: {orderProduct.quantity}</div>

          <img className="product-image" src={orderProduct.product.image} />

          <div className="progress-labels-container">
            <div className={`progress-label ${isPreparing && "current-status"}`}>Preparing</div>
            <div className={`progress-label ${isShipped && "current-status"}`}>Shipped</div>
            <div className={`progress-label ${isDelivered && "current-status"}`}>Delivered</div>
          </div>

          <div className="progress-bar-container">
            <div
              className="progress-bar"
              style={{
                width: `${deliveryPercent}%`,
              }}
            ></div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Tracking;
