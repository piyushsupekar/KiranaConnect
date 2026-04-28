import { useEffect, useState } from "react";

import {
  listenToCustomerOrders,
  listenToOrder,
  listenToStoreOrders
} from "../services/orders";

export function useStoreOrders(storeId) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(Boolean(storeId));

  useEffect(() => {
    if (!storeId) return undefined;
    setLoading(true);
    const unsubscribe = listenToStoreOrders(storeId, (nextOrders) => {
      setOrders(nextOrders);
      setLoading(false);
    });
    return unsubscribe;
  }, [storeId]);

  return { orders, loading };
}

export function useCustomerOrders(customerId) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(Boolean(customerId));

  useEffect(() => {
    if (!customerId) return undefined;
    setLoading(true);
    const unsubscribe = listenToCustomerOrders(customerId, (nextOrders) => {
      setOrders(nextOrders);
      setLoading(false);
    });
    return unsubscribe;
  }, [customerId]);

  return { orders, loading };
}

export function useOrder(orderId) {
  const [order, setOrder] = useState(null);

  useEffect(() => {
    if (!orderId) return undefined;
    return listenToOrder(orderId, setOrder);
  }, [orderId]);

  return order;
}
