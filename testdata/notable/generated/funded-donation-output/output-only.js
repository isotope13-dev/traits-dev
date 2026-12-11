function build(transactionBuilder, bchDonation) {
  transactionBuilder.addOutput(bchDonation('psf').donations, PSF_DONATION)
  let satoshisNeeded = satoshisToSend + fee
}
