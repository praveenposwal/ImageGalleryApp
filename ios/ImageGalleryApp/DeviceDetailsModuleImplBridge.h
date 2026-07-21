/**
 * DeviceDetailsModuleImplBridge.h
 *
 * WHY THIS FILE EXISTS:
 * Importing "ImageGalleryApp-Swift.h" in an Objective-C++ file forces the
 * compiler to resolve ALL ObjC declarations for ALL Swift files in the project
 * — including AppDelegate and ReactNativeDelegate, which inherit from UIKit and
 * React Native framework types. Getting those dependencies in scope in an
 * Objective-C++ (.mm) context is fragile.
 *
 * Instead, this header provides the minimal @interface declaration for just
 * DeviceDetailsModuleImpl — the only Swift class DeviceDetailsModule.mm needs.
 * At link time the Swift object is linked in correctly; no runtime difference.
 *
 * This is the same technique used in large mixed-language codebases to break
 * circular import chains: declare the interface explicitly rather than including
 * the auto-generated umbrella header.
 */

#import <Foundation/Foundation.h>

// Mirrors the @objcMembers Swift class DeviceDetailsModuleImpl.
// The method signature must exactly match what @objcMembers generates for:
//   func getDeviceInfo(resolve: @escaping ([String:Any])->Void,
//                      reject:  @escaping (String,String)->Void)
// Xcode maps that to the ObjC selector: getDeviceInfoWithResolve:reject:
@interface DeviceDetailsModuleImpl : NSObject
- (void)getDeviceInfoWithResolve:(void (^)(NSDictionary<NSString *, id> *))resolve
                          reject:(void (^)(NSString *, NSString *))reject;
- (void)openHelloNativeScreen;
@end
