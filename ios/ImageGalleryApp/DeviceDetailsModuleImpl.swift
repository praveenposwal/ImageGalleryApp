import Foundation
import UIKit

/**
 * DeviceDetailsModuleImpl
 *
 * Pure Swift business logic. This class deliberately does NOT use any React Native
 * Objective-C types (RCTPromiseResolveBlock etc.) because those are ObjC typedefs
 * invisible to Swift without a bridging header.
 *
 * Instead, we use plain Swift closures. The .mm wrapper above adapts between
 * those Swift closures and the RCTPromise blocks that React Native provides.
 *
 * @objcMembers exposes ALL methods of this class to Objective-C via the
 * auto-generated ImageGalleryApp-Swift.h bridging header. Without this, the
 * .mm file could not call our Swift methods.
 */
// @objc(DeviceDetailsModuleImpl) explicitly forces the Swift compiler to emit the
// Objective-C class registration symbol: _OBJC_CLASS_$_DeviceDetailsModuleImpl
// which the ObjC++ DeviceDetailsModule.mm file references via its @interface declaration.
//
// @objcMembers alone makes MEMBERS available to ObjC but the class-level ObjC symbol
// was not being resolved at link time without the explicit @objc annotation on the class.
@objc(DeviceDetailsModuleImpl)
@objcMembers
class DeviceDetailsModuleImpl: NSObject {

  func getDeviceInfo(
    resolve: @escaping ([String: Any]) -> Void,
    reject: @escaping (String, String) -> Void
  ) {
    // UIDevice must be accessed on the main thread
    DispatchQueue.main.async {
      UIDevice.current.isBatteryMonitoringEnabled = true

      let model = UIDevice.current.model            // e.g. "iPhone", "iPad"
      let osVersion = UIDevice.current.systemVersion // e.g. "18.0"
      let batteryLevel = UIDevice.current.batteryLevel // 0.0-1.0, or -1 on simulator

      UIDevice.current.isBatteryMonitoringEnabled = false

      // Simulator returns -1.0 (no battery hardware) — show 0 in that case
      let batteryPercent: Double = batteryLevel >= 0 ? Double(batteryLevel) * 100.0 : 0.0

      resolve([
        "model": model,
        "osVersion": osVersion,
        "batteryLevel": batteryPercent
      ])
    }
  }
  
  @objc func openHelloNativeScreen() {
    DispatchQueue.main.async {
      guard let rootVC = UIApplication.shared.connectedScenes
        .compactMap({ ($0 as? UIWindowScene)?.keyWindow?.rootViewController })
        .first else { return }

      let helloVC = HelloNativeViewController()
      helloVC.modalPresentationStyle = .fullScreen
      rootVC.present(helloVC, animated: true)
    }
  }
}
