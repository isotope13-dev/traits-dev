// Synthetic registration helper: the verification method comes from the
// caller's options, and no literal SMS or voice method is written here.
export async function requestCode(sock, phoneNumber, channel) {
  const result = { number: phoneNumber, isBanned: false }
  await sock.requestRegistrationCode({ phoneNumber, method: channel })
  return result
}
