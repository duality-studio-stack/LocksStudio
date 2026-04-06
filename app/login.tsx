import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react-native';
import { MotiView } from 'moti';
import * as Haptics from 'expo-haptics';

import { theme } from '@/constants/theme';
import { useAuthStore } from '@/store/auth';

export default function LoginScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const login = useAuthStore(s => s.login);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (role: 'client' | 'pro') => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    const userData = role === 'client'
      ? { name: 'Jasmina Duality', email: email || 'jasmina@dualitystudio.fr', avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&h=200&fit=crop&crop=face' }
      : { name: 'Awa Diallo', email: email || 'awa@lockstudio.io', avatar: 'https://images.unsplash.com/photo-1611432579699-484f7990b127?w=200&h=200&fit=crop&crop=face' };

    login(role, userData);

    if (role === 'pro') {
      router.replace('/(pro)');
    } else {
      router.replace('/(tabs)');
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.ebene }}>
      <KeyboardAvoidingView 
        style={{ flex: 1 }} 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView 
          style={{ flex: 1 }}
          contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', paddingHorizontal: 28, paddingBottom: insets.bottom + 20 }}
          keyboardShouldPersistTaps="handled"
        >
          {/* Logo Area */}
          <MotiView
            from={{ opacity: 0, translateY: -20 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 600 }}
            style={{ alignItems: 'center', marginBottom: 48 }}
          >
            <View style={{
              width: 70, height: 70, borderRadius: 16,
              backgroundColor: theme.colors.success,
              alignItems: 'center', justifyContent: 'center',
              marginBottom: 20,
            }}>
              <Text style={{ fontSize: 28, fontWeight: '900', color: '#FFFFFF' }}>L</Text>
            </View>
            <Text style={{ fontFamily: theme.typography.fontAccent, fontSize: 32, color: '#FFFFFF', marginBottom: 6 }}>
              LockStudio
            </Text>
            <Text style={{ fontSize: 14, color: 'rgba(255,255,255,0.4)' }}>
              L'art des locks, simplifié.
            </Text>
          </MotiView>

          {/* Form */}
          <MotiView
            from={{ opacity: 0, translateY: 15 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 500, delay: 200 }}
          >
            {/* Email */}
            <View style={{
              flexDirection: 'row', alignItems: 'center',
              backgroundColor: 'rgba(255,255,255,0.08)',
              borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)',
              borderRadius: theme.radius.md,
              paddingHorizontal: 16, marginBottom: 14,
            }}>
              <Mail size={18} color="rgba(255,255,255,0.3)" />
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="Email"
                placeholderTextColor="rgba(255,255,255,0.25)"
                keyboardType="email-address"
                autoCapitalize="none"
                style={{ flex: 1, paddingVertical: 16, marginLeft: 12, fontSize: 15, color: '#FFFFFF' }}
              />
            </View>

            {/* Password */}
            <View style={{
              flexDirection: 'row', alignItems: 'center',
              backgroundColor: 'rgba(255,255,255,0.08)',
              borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)',
              borderRadius: theme.radius.md,
              paddingHorizontal: 16, marginBottom: 8,
            }}>
              <Lock size={18} color="rgba(255,255,255,0.3)" />
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="Mot de passe"
                placeholderTextColor="rgba(255,255,255,0.25)"
                secureTextEntry={!showPassword}
                style={{ flex: 1, paddingVertical: 16, marginLeft: 12, fontSize: 15, color: '#FFFFFF' }}
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                {showPassword ? <EyeOff size={18} color="rgba(255,255,255,0.3)" /> : <Eye size={18} color="rgba(255,255,255,0.3)" />}
              </TouchableOpacity>
            </View>

            <TouchableOpacity style={{ alignSelf: 'flex-end', marginBottom: 32 }}>
              <Text style={{ fontSize: 13, color: theme.colors.brunDore }}>Mot de passe oublié ?</Text>
            </TouchableOpacity>
          </MotiView>

          {/* Login Buttons */}
          <MotiView
            from={{ opacity: 0, translateY: 15 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 500, delay: 400 }}
          >
            {/* Client Login */}
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => handleLogin('client')}
              style={{
                backgroundColor: theme.colors.success,
                paddingVertical: 18,
                borderRadius: theme.radius.pill,
                alignItems: 'center',
                marginBottom: 12,
              }}
            >
              <Text style={{ color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' }}>
                Connexion Client
              </Text>
            </TouchableOpacity>

            {/* Pro Login */}
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => handleLogin('pro')}
              style={{
                backgroundColor: 'transparent',
                paddingVertical: 18,
                borderRadius: theme.radius.pill,
                alignItems: 'center',
                borderWidth: 1.5, borderColor: theme.colors.brunDore,
              }}
            >
              <Text style={{ color: theme.colors.brunDore, fontSize: 16, fontWeight: 'bold' }}>
                Connexion Professionnel
              </Text>
            </TouchableOpacity>
          </MotiView>

          {/* Signup link */}
          <MotiView
            from={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ type: 'timing', duration: 400, delay: 600 }}
            style={{ marginTop: 32, alignItems: 'center' }}
          >
            <TouchableOpacity onPress={() => router.push('/signup' as any)}>
              <Text style={{ fontSize: 14, color: 'rgba(255,255,255,0.4)' }}>
                Pas de compte ?{' '}
                <Text style={{ color: theme.colors.brunDore, fontWeight: 'bold' }}>Créer un compte</Text>
              </Text>
            </TouchableOpacity>
          </MotiView>

        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
