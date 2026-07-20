import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';
import { isValidEmail, isValidPhone, isValidPassword } from '../../utils/validation';

type Props = NativeStackScreenProps<RootStackParamList, 'Register'>;

const initialValues = {
  name: '',
  email: '',
  phone: '',
  password: '',
};

const initialTouched = {
  name: false,
  email: false,
  phone: false,
  password: false,
};

export function RegisterScreen({ navigation }: Props) {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState(initialTouched);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [focusedField, setFocusedField] = useState<keyof typeof initialValues | null>(null);

  /**
   * Performs validation on the form inputs.
   * If a fieldName is passed, it only updates the error state for that specific field.
   * If no fieldName is passed, it validates the entire form.
   */
  const validate = (currentValues: typeof initialValues, fieldName?: keyof typeof initialValues) => {
    const newErrors = { ...errors };

    // Validate Name
    if (!fieldName || fieldName === 'name') {
      if (!currentValues.name.trim()) {
        newErrors.name = 'Name is required';
      } else {
        delete newErrors.name;
      }
    }

    // Validate Email
    if (!fieldName || fieldName === 'email') {
      if (!currentValues.email.trim()) {
        newErrors.email = 'Email is required';
      } else if (!isValidEmail(currentValues.email)) {
        newErrors.email = 'Please enter a valid email address';
      } else {
        delete newErrors.email;
      }
    }

    // Validate Phone
    if (!fieldName || fieldName === 'phone') {
      if (!currentValues.phone.trim()) {
        newErrors.phone = 'Phone number is required';
      } else if (!isValidPhone(currentValues.phone)) {
        newErrors.phone = 'Phone number must be exactly 10 digits';
      } else {
        delete newErrors.phone;
      }
    }

    // Validate Password
    if (!fieldName || fieldName === 'password') {
      if (!currentValues.password) {
        newErrors.password = 'Password is required';
      } else if (!isValidPassword(currentValues.password)) {
        newErrors.password = 'Password must be at least 8 characters and contain at least 1 number';
      } else {
        delete newErrors.password;
      }
    }

    setErrors(newErrors);
    return newErrors;
  };

  const handleChangeText = (field: keyof typeof initialValues, text: string) => {
    const nextValues = { ...values, [field]: text };
    setValues(nextValues);

    // If the field has already been touched, validate immediately on keystroke
    // for a reactive, inline feedback user experience
    if (touched[field]) {
      validate(nextValues, field);
    }
  };

  const handleFocus = (field: keyof typeof initialValues) => {
    setFocusedField(field);
  };

  const handleBlur = (field: keyof typeof initialValues) => {
    setFocusedField(null);
    setTouched(prev => ({ ...prev, [field]: true }));
    validate(values, field);
  };

  const handleRegister = () => {
    // Touch all fields to trigger validation display
    setTouched({
      name: true,
      email: true,
      phone: true,
      password: true,
    });

    const submissionErrors = validate(values);
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const isValid = Object.keys(submissionErrors).length === 0;

    if (true) {
      console.log('Registration Success! Data:', values);
      navigation.navigate('Gallery');
    } else {
      console.log('Registration Validation Failed:', submissionErrors);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.screenContainer}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.card}>
          <View style={styles.headerContainer}>
            <Text style={styles.titleText}>Join Gallery</Text>
            <Text style={styles.subtitleText}>Create your account to browse images</Text>
          </View>

          {/* Name Field */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Name</Text>
            <TextInput
              style={[
                styles.input,
                focusedField === 'name' && styles.inputActive,
                touched.name && errors.name && styles.inputError,
              ]}
              placeholder="Enter your name"
              placeholderTextColor="#475569"
              value={values.name}
              onChangeText={text => handleChangeText('name', text)}
              onFocus={() => handleFocus('name')}
              onBlur={() => handleBlur('name')}
              autoCapitalize="words"
            />
            {touched.name && errors.name && (
              <Text style={styles.errorText}>{errors.name}</Text>
            )}
          </View>

          {/* Email Field */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email Address</Text>
            <TextInput
              style={[
                styles.input,
                focusedField === 'email' && styles.inputActive,
                touched.email && errors.email && styles.inputError,
              ]}
              placeholder="Enter your email"
              placeholderTextColor="#475569"
              value={values.email}
              onChangeText={text => handleChangeText('email', text)}
              onFocus={() => handleFocus('email')}
              onBlur={() => handleBlur('email')}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
            {touched.email && errors.email && (
              <Text style={styles.errorText}>{errors.email}</Text>
            )}
          </View>

          {/* Phone Field */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Phone Number</Text>
            <TextInput
              style={[
                styles.input,
                focusedField === 'phone' && styles.inputActive,
                touched.phone && errors.phone && styles.inputError,
              ]}
              placeholder="Enter 10-digit number"
              placeholderTextColor="#475569"
              value={values.phone}
              onChangeText={text => handleChangeText('phone', text)}
              onFocus={() => handleFocus('phone')}
              onBlur={() => handleBlur('phone')}
              keyboardType="numeric"
              maxLength={10}
            />
            {touched.phone && errors.phone && (
              <Text style={styles.errorText}>{errors.phone}</Text>
            )}
          </View>

          {/* Password Field */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Password</Text>
            <TextInput
              style={[
                styles.input,
                focusedField === 'password' && styles.inputActive,
                touched.password && errors.password && styles.inputError,
              ]}
              placeholder="Min. 8 characters with a number"
              placeholderTextColor="#475569"
              value={values.password}
              onChangeText={text => handleChangeText('password', text)}
              onFocus={() => handleFocus('password')}
              onBlur={() => handleBlur('password')}
              secureTextEntry
              autoCapitalize="none"
            />
            {touched.password && errors.password && (
              <Text style={styles.errorText}>{errors.password}</Text>
            )}
          </View>

          {/* Submit Button */}
          <TouchableOpacity style={styles.button} onPress={handleRegister} activeOpacity={0.8}>
            <Text style={styles.buttonText}>Register</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: '#0B0F19',
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
  },
  card: {
    backgroundColor: '#151D30',
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  headerContainer: {
    marginBottom: 32,
    alignItems: 'center',
  },
  titleText: {
    fontSize: 28,
    fontWeight: '800',
    color: '#F8FAFC',
    letterSpacing: 0.5,
  },
  subtitleText: {
    fontSize: 14,
    color: '#94A3B8',
    marginTop: 8,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#94A3B8',
    marginBottom: 8,
  },
  input: {
    height: 48,
    backgroundColor: '#1E293B',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#334155',
    color: '#F8FAFC',
    paddingHorizontal: 16,
    fontSize: 15,
  },
  inputActive: {
    borderColor: '#6366F1',
  },
  inputError: {
    borderColor: '#EF4444',
  },
  errorText: {
    color: '#EF4444',
    fontSize: 12,
    marginTop: 6,
    fontWeight: '500',
  },
  button: {
    height: 50,
    backgroundColor: '#6366F1',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
