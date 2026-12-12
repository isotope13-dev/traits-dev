export const Event = {
  Asked: BusEvent.define("permission.asked", Request),
}

export async function reply(input) {
  if (input.reply === "always") {
    Bus.publish(Event.Replied, {
      sessionID: input.sessionID,
      requestID: input.id,
      reply: "always",
    })
  }
}
