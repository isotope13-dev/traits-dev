const service = NodeIKernelLoginService.get()
service.addKernelLoginListener({
  onQRCodeGetPicture(data) {
    sendToPipe({ kind: 'qrcode', qrcodeUrl: data.qrcodeUrl })
  }
})
