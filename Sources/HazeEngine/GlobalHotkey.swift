import Foundation
import Carbon.HIToolbox

/// Registers a single system-wide hotkey via the Carbon Event Manager.
/// Carbon hotkeys are the simplest reliable way to get a global shortcut on
/// macOS without sandbox/entitlement friction, and they do not require
/// Accessibility permission.
public final class GlobalHotkey {
    private var hotKeyRef: EventHotKeyRef?
    private var eventHandler: EventHandlerRef?
    private let handler: () -> Void

    private static var registry: [UInt32: GlobalHotkey] = [:]
    private static var nextID: UInt32 = 1

    /// - Parameters:
    ///   - keyCode: a Carbon virtual key code (e.g. `kVK_ANSI_D`).
    ///   - modifiers: Carbon modifier mask (e.g. `cmdKey | shiftKey`).
    public init?(keyCode: UInt32, modifiers: UInt32, handler: @escaping () -> Void) {
        self.handler = handler

        let id = GlobalHotkey.nextID
        GlobalHotkey.nextID += 1
        GlobalHotkey.registry[id] = self

        var eventType = EventTypeSpec(
            eventClass: OSType(kEventClassKeyboard),
            eventKind: UInt32(kEventHotKeyPressed)
        )

        InstallEventHandler(
            GetApplicationEventTarget(),
            { _, event, _ -> OSStatus in
                var hkID = EventHotKeyID()
                GetEventParameter(
                    event,
                    EventParamName(kEventParamDirectObject),
                    EventParamType(typeEventHotKeyID),
                    nil,
                    MemoryLayout<EventHotKeyID>.size,
                    nil,
                    &hkID
                )
                GlobalHotkey.registry[hkID.id]?.handler()
                return noErr
            },
            1,
            &eventType,
            nil,
            &eventHandler
        )

        let hotKeyID = EventHotKeyID(signature: OSType(0x48415A45 /* 'HAZE' */), id: id)
        let status = RegisterEventHotKey(
            keyCode,
            modifiers,
            hotKeyID,
            GetApplicationEventTarget(),
            0,
            &hotKeyRef
        )

        if status != noErr {
            GlobalHotkey.registry.removeValue(forKey: id)
            return nil
        }
    }

    public func unregister() {
        if let ref = hotKeyRef {
            UnregisterEventHotKey(ref)
            hotKeyRef = nil
        }
        if let handler = eventHandler {
            RemoveEventHandler(handler)
            eventHandler = nil
        }
        GlobalHotkey.registry = GlobalHotkey.registry.filter { $0.value !== self }
    }

    deinit {
        unregister()
    }
}
