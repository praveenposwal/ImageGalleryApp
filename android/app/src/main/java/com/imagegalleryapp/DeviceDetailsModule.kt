package com.imagegalleryapp

import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.os.BatteryManager
import android.os.Build
import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.WritableMap

/**
 * Native DeviceDetails Module (TurboModule)
 * 
 * Why extend NativeDeviceDetailsSpec?
 * In the New Architecture, CodeGen reads our TypeScript spec file and generates an abstract 
 * class `NativeDeviceDetailsSpec`. Inheriting from this class ensures that our Kotlin implementation 
 * matches the TypeScript contract exactly. If they drift, the Android compiler will throw an error 
 * immediately during the Gradle build step.
 */
class DeviceDetailsModule(reactContext: ReactApplicationContext) : NativeDeviceDetailsSpec(reactContext) {

    override fun getName(): String {
        return NAME
    }

    /**
     * Resolves the device details and passes them back to React Native.
     * JNI handles converting WritableMap into a standard JavaScript object.
     */
    override fun getDeviceInfo(promise: Promise) {
        try {
            val map: WritableMap = Arguments.createMap().apply {
                putString("model", Build.MODEL)
                putString("osVersion", Build.VERSION.RELEASE)
                putDouble("batteryLevel", getBatteryLevel())
            }
            promise.resolve(map)
        } catch (e: Exception) {
            promise.reject("ERROR_DEVICE_INFO", e.message, e)
        }
    }

    override fun openHelloNativeScreen() {
        val intent = Intent(reactApplicationContext, HelloNativeActivity::class.java)
        intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        reactApplicationContext.startActivity(intent)
    }

    /**
     * Fetches current battery level percentage using Android's BatteryManager.
     */
    private fun getBatteryLevel(): Double {
        val intentFilter = IntentFilter(Intent.ACTION_BATTERY_CHANGED)
        val batteryStatus: Intent? = reactApplicationContext.registerReceiver(null, intentFilter)
        val level: Int = batteryStatus?.getIntExtra(BatteryManager.EXTRA_LEVEL, -1) ?: -1
        val scale: Int = batteryStatus?.getIntExtra(BatteryManager.EXTRA_SCALE, -1) ?: -1
        return if (level >= 0 && scale > 0) {
            (level.toFloat() / scale.toFloat() * 100.0)
        } else {
            0.0
        }
    }

    companion object {
        const val NAME = "DeviceDetails"
    }
}
