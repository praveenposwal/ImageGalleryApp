import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, ActivityIndicator, TouchableOpacity } from 'react-native';
import NativeDeviceDetails from '../../specs/NativeDeviceDetails';

interface DeviceInfoState {
  model: string;
  osVersion: string;
  batteryLevel: number;
}

export function DeviceInfoScreen() {
  const [deviceInfo, setDeviceInfo] = useState<DeviceInfoState | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchDeviceInfo = async () => {
    setLoading(true);
    setError(null);
    try {
      if (NativeDeviceDetails) {
        // Invoking our custom JSI TurboModule method.
        // Under the New Architecture, this makes a direct C++ binding JSI call to the native side
        // rather than passing asynchronous serialized JSON messages over the old React Native Bridge.
        const info = await NativeDeviceDetails.getDeviceInfo();
        setDeviceInfo(info);
      } else {
        setError('DeviceDetails TurboModule is not available in this build context');
      }
    } catch (err: any) {
      console.error('Failed to resolve device details:', err);
      setError(err?.message || 'Failed to retrieve hardware info');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDeviceInfo();
  }, []);

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#10B981" />
        <Text style={styles.loadingText}>Reading native hardware specs...</Text>
      </View>
    );
  }

  if (error || !deviceInfo) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>Native Module Error</Text>
        <Text style={styles.errorSubText}>{error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={fetchDeviceInfo}>
          <Text style={styles.retryText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Native Device Specs</Text>
      <Text style={styles.subtitle}>Fetched directly via Android TurboModule (JSI)</Text>

      <View style={styles.card}>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Device Model:</Text>
          <Text style={styles.value}>{deviceInfo.model}</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.infoRow}>
          <Text style={styles.label}>OS Version:</Text>
          <Text style={styles.value}>Android {deviceInfo.osVersion}</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.infoRow}>
          <Text style={styles.label}>Battery Level:</Text>
          <Text style={[styles.value, styles.batteryText]}>
            {deviceInfo.batteryLevel.toFixed(1)}%
          </Text>
        </View>
      </View>

      <TouchableOpacity style={styles.refreshButton} onPress={fetchDeviceInfo}>
        <Text style={styles.refreshText}>Refresh battery level</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A', // Slate 900 dark background
    padding: 20,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0F172A',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#F8FAFC',
    marginTop: 20,
  },
  subtitle: {
    fontSize: 14,
    color: '#10B981', // Emerald green success color
    marginTop: 4,
    marginBottom: 24,
  },
  card: {
    backgroundColor: '#1E293B', // Slate 800 card box
    borderRadius: 8,
    padding: 16,
    marginBottom: 24,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  label: {
    fontSize: 16,
    color: '#94A3B8', // Slate 400 label text
    fontWeight: '600',
  },
  value: {
    fontSize: 16,
    color: '#F8FAFC', // Slate 50 value text
    fontWeight: 'bold',
  },
  batteryText: {
    color: '#10B981', // Batteries display highlighted green
  },
  divider: {
    height: 1,
    backgroundColor: '#334155', // Slate 700 divider
  },
  loadingText: {
    marginTop: 12,
    color: '#94A3B8',
    fontSize: 14,
  },
  errorText: {
    color: '#EF4444',
    fontSize: 18,
    fontWeight: 'bold',
  },
  errorSubText: {
    color: '#64748B',
    fontSize: 14,
    marginTop: 4,
    textAlign: 'center',
    marginBottom: 16,
  },
  retryButton: {
    backgroundColor: '#10B981',
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 6,
  },
  retryText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  refreshButton: {
    borderColor: '#10B981',
    borderWidth: 1,
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  refreshText: {
    color: '#10B981',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
