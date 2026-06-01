import Foundation
import ServiceManagement

/// Manages the "Launch at login" preference using the modern `SMAppService`
/// API (macOS 13+). Registration only takes effect for a real `.app` bundle;
/// when running the bare SwiftPM binary it is a safe no-op.
public enum LoginItemManager {
    public static var isEnabled: Bool {
        SMAppService.mainApp.status == .enabled
    }

    /// Apply the desired state, returning whether the system state now matches.
    @discardableResult
    public static func setEnabled(_ enabled: Bool) -> Bool {
        do {
            if enabled {
                if SMAppService.mainApp.status != .enabled {
                    try SMAppService.mainApp.register()
                }
            } else {
                if SMAppService.mainApp.status == .enabled {
                    try SMAppService.mainApp.unregister()
                }
            }
            return true
        } catch {
            // Not fatal: most commonly fails when not running from a bundle,
            // or before the user has approved the login item in System Settings.
            NSLog("Haze: login item update failed: \(error.localizedDescription)")
            return false
        }
    }
}
