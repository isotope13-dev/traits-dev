import { Expo } from "expo-server-sdk"

const expo = new Expo()

export async function notifyPhone(pushToken) {
  await expo.sendPushNotificationsAsync([
    { to: pushToken, title: "Done", body: "Agent finished", data: { kind: "idle" } },
  ])
}
