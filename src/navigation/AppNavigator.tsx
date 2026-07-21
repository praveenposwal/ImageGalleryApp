import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RegisterScreen } from '../screens/RegisterScreen';
import { GalleryScreen } from '../screens/GalleryScreen';
import { DetailsScreen } from '../screens/DetailsScreen';
import { DeviceInfoScreen } from '../screens/DeviceInfoScreen';
import { RootStackParamList } from './types';
import { View } from 'react-native';
import NativeDeviceDetails from '../specs/NativeDeviceDetails';

const Stack = createNativeStackNavigator<RootStackParamList>();

// Separated component to avoid react/no-unstable-nested-components linter warning
const HeaderInfoButton = ({ onPress, icon }: { onPress: () => void; icon: string }) => (
  <TouchableOpacity
    onPress={onPress}
    style={styles.headerButton}
    activeOpacity={0.7}
  >
    <Text style={styles.headerButtonText}>{icon}</Text>
  </TouchableOpacity>
);

export function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Register"
      screenOptions={{
        headerStyle: {
          backgroundColor: '#1E293B', // Sleek slate header background
        },
        headerTintColor: '#F8FAFC', // Slate 50 title text
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen
        name="Register"
        component={RegisterScreen}
        options={{ title: 'Create Account' }}
      />
      <Stack.Screen
        name="Gallery"
        component={GalleryScreen}
        options={({ navigation }) => ({
          title: 'Image Gallery',
          // Custom header action button (Android Analogy: Action Menu item in Toolbar)
          // eslint-disable-next-line react/no-unstable-nested-components
          headerRight: () => (
            <View style={{ flexDirection: 'row', gap: 16 }}>
              <HeaderInfoButton icon="📱" onPress={() => NativeDeviceDetails.openHelloNativeScreen()} />
              <HeaderInfoButton icon="ℹ️" onPress={() => navigation.navigate('DeviceInfo')} />
            </View>
          ),
        })}
      />
      <Stack.Screen
        name="Details"
        component={DetailsScreen}
        options={{ title: 'Photo Details' }}
      />
      <Stack.Screen
        name="DeviceInfo"
        component={DeviceInfoScreen}
        options={{ title: 'Device Details' }}
      />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  headerButton: {
    padding: 6,
  },
  headerButtonText: {
    fontSize: 20,
  },
});
