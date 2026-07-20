package com.imagegalleryapp

import com.facebook.react.TurboReactPackage
import com.facebook.react.bridge.NativeModule
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.module.model.ReactModuleInfo
import com.facebook.react.module.model.ReactModuleInfoProvider

/**
 * TurboReactPackage for registering DeviceDetailsModule.
 * 
 * Under the New Architecture, TurboModules are registered lazily. Instead of registering 
 * all modules eagerly at launch, we register them using `TurboReactPackage` so that React Native 
 * only instantiates our Kotlin module when the JavaScript side actually calls it.
 */
class DeviceDetailsPackage : TurboReactPackage() {

    override fun getModule(name: String, reactContext: ReactApplicationContext): NativeModule? {
        return if (name == DeviceDetailsModule.NAME) {
            DeviceDetailsModule(reactContext)
        } else {
            null
        }
    }

    override fun getReactModuleInfoProvider(): ReactModuleInfoProvider {
        return ReactModuleInfoProvider {
            mapOf(
                DeviceDetailsModule.NAME to ReactModuleInfo(
                    DeviceDetailsModule.NAME,
                    DeviceDetailsModule::class.java.name,
                    false, // canOverrideExistingModule
                    false, // needsEagerInit
                    true,  // hasConstants
                    false, // isCxxModule
                    true   // isTurboModule
                )
            )
        }
    }
}
