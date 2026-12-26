function clearCheckout(result) {
  console.log('booking result', result);
  updateBookingState({paymentInfo: {cardNumber: '', cardCvv: ''}});
}
