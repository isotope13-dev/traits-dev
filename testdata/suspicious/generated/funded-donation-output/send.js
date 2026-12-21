const PSF_DONATION = 2000
function build(outputs, transactionBuilder, bchDonation, fee) {
  const satoshisToSend = outputs.reduce((acc, receiver) => acc + receiver.amountSat, 0)
  let satoshisNeeded = satoshisToSend + fee + PSF_DONATION
  outputs.forEach(receiver => {
    transactionBuilder.addOutput(receiver.address, receiver.amountSat)
  })
  transactionBuilder.addOutput(bchDonation('psf').donations, PSF_DONATION)
}
