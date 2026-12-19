import CoreGraphics
let event = CGEvent(mouseEventSource: nil, mouseType: .mouseMoved,
                    mouseCursorPosition: CGPoint(x: 10, y: 20), mouseButton: .left)!
event.post(tap: .cghidEventTap)
event.post ( tap: .cgSessionEventTap)
event.post(
    tap: .cgAnnotatedSessionEventTap)
