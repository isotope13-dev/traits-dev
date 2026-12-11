function build(outputs, transactionBuilder, bchDonation, fee) {
  const satoshisToSend = outputs.reduce((acc, receiver) => acc + receiver.amountSat, 0)
  let satoshisNeeded = satoshisToSend + fee
  fee += 148
  outputs.forEach(receiver => {
    transactionBuilder.addOutput(receiver.address, receiver.amountSat)
  })
  transactionBuilder.addOutput(bchDonation('psf').donations, receiver.amountSat)
}
