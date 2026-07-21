import type { TurboModule } from 'react-native';
import { TurboModuleRegistry } from 'react-native';

export interface Spec extends TurboModule {
  /**
   * Fetches hardware details of the current device.
   * 
   * Why return a Promise?
   * In TurboModules, async methods returning Promises are standard. JSI allows synchronous calls,
   * but async is safer to prevent blocking the UI, even though in our case it reads Build variables 
   * instantly.
   * 
   * JNI CodeGen generates this signature in Java/Kotlin as:
   * void getDeviceInfo(Promise promise);
   */
  getDeviceInfo(): Promise<{
    model: string;
    osVersion: string;
    batteryLevel: number;
  }>;

  openHelloNativeScreen(): void;
}

export default TurboModuleRegistry.getEnforcing<Spec>('DeviceDetails');
