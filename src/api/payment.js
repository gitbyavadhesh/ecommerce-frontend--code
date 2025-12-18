import client from "./axiosClient";

export const demoPayment = (orderId) => client.post("/api/payment/demo-payment", { orderId });