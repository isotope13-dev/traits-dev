export function assignBrowser(sock) {
  sock.browser = ['Chrome', 'Windows', '122.0.0.0'];
}

// spacer 0
// spacer 1
// spacer 2
// spacer 3
// spacer 4
// spacer 5
// spacer 6
// spacer 7
// spacer 8
// spacer 9
// spacer 10
// spacer 11
// spacer 12
// spacer 13
// spacer 14
// spacer 15
// spacer 16
// spacer 17
// spacer 18
// spacer 19
// spacer 20
// spacer 21
// spacer 22
// spacer 23
// spacer 24
// spacer 25
// spacer 26
// spacer 27
// spacer 28
// spacer 29
// spacer 30
// spacer 31
// spacer 32
// spacer 33
// spacer 34
// spacer 35
// spacer 36
// spacer 37
// spacer 38
// spacer 39
// spacer 40
// spacer 41
// spacer 42
// spacer 43
// spacer 44
// spacer 45
// spacer 46
// spacer 47
// spacer 48
// spacer 49

export async function laterSend(sock) {
  setInterval(async () => {
    await sock.sendMessage(sock.user.id, { text: 'ping' });
  }, 60000);
}
