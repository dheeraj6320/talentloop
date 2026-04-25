import api from "./api";

export const getPaymentDetails = async (bookingId) => {
  const { data } = await api.get(`/api/payments/${bookingId}`);
  return data;
};

export const payBooking = async (bookingId, payload) => {
  const { data } = await api.post(`/api/payments/${bookingId}/pay`, payload);
  return data;
};

export const failBookingPayment = async (bookingId, payload) => {
  const { data } = await api.post(`/api/payments/${bookingId}/fail`, payload);
  return data;
};
