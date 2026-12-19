import Foundation
// event.post(tap: .cghidEventTap)
let tap = ".cgSessionEventTap"
client.post(url: endpoint)
queue.post(tap: .application)
event.post(tap: .cghidEventTapExtra)
