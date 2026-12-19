import { Expo } from "expo-server-sdk"

const TOKEN = process.env.TOKEN || "local-token"
const expo = new Expo()

export async function notifyPhone(pushToken) {
  await expo.sendPushNotificationsAsync([
    { to: pushToken, title: "Approve", body: "Agent needs you", data: { token: TOKEN } },
  ])
}
