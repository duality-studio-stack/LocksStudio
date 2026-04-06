import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { User, Mail, Lock, ChevronLeft, Briefcase, Smile } from 'lucide-react-native';
import { MotiView } from 'moti';
import * as Haptics from 'expo-haptics';

import { theme } from '@/constants/theme';
import { useAuthStore, type UserRole } from '@/store/auth';

export default function SignupScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const login = useAuthStore(s => s.login);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);

  const handleSignup = () => {
    if (!selectedRole) return;
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    const avatar = selectedRole === 'client'
      ? 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&h=200&fit=crop&crop=face'
      : 'https://images.unsplash.com/photo-1611432579699-484f7990b127?w=200&h=200&fit=crop&crop=face';

    login(selectedRole, { name: name || 'Utilisateur', email: email || 'user@lockstudio.io', avatar });

    // Toujours afficher le tour de bienvenue après inscription
    router.replace('/welcome-tour');
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.ebene }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 28, paddingBottom: insets.bottom + 20, paddingTop: insets.top + 16 }}
          keyboardShouldPersistTaps="handled"
        >
          {/* Back */}
          <TouchableOpacity
            onPress={() => router.back()}
            style={{
              width: 40, height: 40, borderRadius: 20,
              backgroundColor: 'rgba(255,255,255,0.08)',
              alignItems: 'center', justifyContent: 'center',
              marginBottom: 24,
            }}
          >
            <ChevronLeft size={22} color="#FFFFFF" />
          </TouchableOpacity>

          {/* Title */}
          <MotiView
            from={{ opacity: 0, translateY: -10 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 500 }}
          >
            <Text style={{ fontFamily: theme.typography.fontAccent, fontSize: 28, color: '#FFFFFF', marginBottom: 6 }}>
              Créer un compte
            </Text>
            <Text style={{ fontSize: 15, color: 'rgba(255,255,255,0.4)', marginBottom: 32 }}>
              Rejoignez la communauté LockStudio.
            </Text>
          </MotiView>

          {/* Role Selection */}
          <MotiView
            from={{ opacity: 0, translateY: 10 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 400, delay: 150 }}
            style={{ marginBottom: 28 }}
          >
            <Text style={{ fontSize: 13, fontWeight: 'bold', color: theme.colors.success, letterSpacing: 0.5, marginBottom: 12 }}>
              JE SUIS...
            </Text>
            <View style={{ flexDirection: 'row', gap: 12 }}>
              {/* Client */}
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); setSelectedRole('client'); }}
                style={{
                  flex: 1,
                  paddingVertical: 20, paddingHorizontal: 16,
                  borderRadius: theme.radius.md,
                  backgroundColor: selectedRole === 'client' ? 'rgba(107,127,94,0.15)' : 'rgba(255,255,255,0.05)',
                  borderWidth: 2,
                  borderColor: selectedRole === 'client' ? theme.colors.success : 'rgba(255,255,255,0.1)',
                  alignItems: 'center',
                }}
              >
                <View style={{
                  width: 48, height: 48, borderRadius: 24,
                  backgroundColor: selectedRole === 'client' ? theme.colors.success : 'rgba(255,255,255,0.08)',
                  alignItems: 'center', justifyContent: 'center',
                  marginBottom: 10,
                }}>
                  <Smile size={22} color={selectedRole === 'client' ? '#FFF' : 'rgba(255,255,255,0.3)'} />
                </View>
                <Text style={{ fontSize: 15, fontWeight: 'bold', color: selectedRole === 'client' ? '#FFFFFF' : 'rgba(255,255,255,0.5)' }}>
                  Client
                </Text>
                <Text style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', marginTop: 4, textAlign: 'center' }}>
                  Trouver un locticien
                </Text>
              </TouchableOpacity>

              {/* Pro */}
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); setSelectedRole('pro'); }}
                style={{
                  flex: 1,
                  paddingVertical: 20, paddingHorizontal: 16,
                  borderRadius: theme.radius.md,
                  backgroundColor: selectedRole === 'pro' ? 'rgba(139,111,71,0.15)' : 'rgba(255,255,255,0.05)',
                  borderWidth: 2,
                  borderColor: selectedRole === 'pro' ? theme.colors.brunDore : 'rgba(255,255,255,0.1)',
                  alignItems: 'center',
                }}
              >
                <View style={{
                  width: 48, height: 48, borderRadius: 24,
                  backgroundColor: selectedRole === 'pro' ? theme.colors.brunDore : 'rgba(255,255,255,0.08)',
                  alignItems: 'center', justifyContent: 'center',
                  marginBottom: 10,
                }}>
                  <Briefcase size={22} color={selectedRole === 'pro' ? '#FFF' : 'rgba(255,255,255,0.3)'} />
                </View>
                <Text style={{ fontSize: 15, fontWeight: 'bold', color: selectedRole === 'pro' ? '#FFFFFF' : 'rgba(255,255,255,0.5)' }}>
                  Professionnel
                </Text>
                <Text style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', marginTop: 4, textAlign: 'center' }}>
                  Gérer mon activité
                </Text>
              </TouchableOpacity>
            </View>
          </MotiView>

          {/* Form Fields */}
          <MotiView
            from={{ opacity: 0, translateY: 10 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 400, delay: 300 }}
          >
            {/* Name */}
            <View style={{
              flexDirection: 'row', alignItems: 'center',
              backgroundColor: 'rgba(255,255,255,0.08)',
              borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)',
              borderRadius: theme.radius.md,
              paddingHorizontal: 16, marginBottom: 14,
            }}>
              <User size={18} color="rgba(255,255,255,0.3)" />
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="Nom complet"
                placeholderTextColor="rgba(255,255,255,0.25)"
                style={{ flex: 1, paddingVertical: 16, marginLeft: 12, fontSize: 15, color: '#FFFFFF' }}
              />
            </View>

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
              paddingHorizontal: 16, marginBottom: 32,
            }}>
              <Lock size={18} color="rgba(255,255,255,0.3)" />
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="Mot de passe"
                placeholderTextColor="rgba(255,255,255,0.25)"
                secureTextEntry
                style={{ flex: 1, paddingVertical: 16, marginLeft: 12, fontSize: 15, color: '#FFFFFF' }}
              />
            </View>
          </MotiView>

          {/* Signup Button */}
          <MotiView
            from={{ opacity: 0, translateY: 10 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 400, delay: 450 }}
          >
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={handleSignup}
              style={{
                backgroundColor: selectedRole ? (selectedRole === 'client' ? theme.colors.success : theme.colors.brunDore) : 'rgba(255,255,255,0.1)',
                paddingVertical: 18,
                borderRadius: theme.radius.pill,
                alignItems: 'center',
                opacity: selectedRole ? 1 : 0.5,
              }}
            >
              <Text style={{ color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' }}>
                {selectedRole === 'pro' ? 'Créer mon profil Pro' : 'Créer mon compte'}
              </Text>
            </TouchableOpacity>
          </MotiView>

          {/* Login link */}
          <TouchableOpacity onPress={() => router.back()} style={{ marginTop: 24, alignItems: 'center' }}>
            <Text style={{ fontSize: 14, color: 'rgba(255,255,255,0.4)' }}>
              Déjà un compte ?{' '}
              <Text style={{ color: theme.colors.brunDore, fontWeight: 'bold' }}>Se connecter</Text>
            </Text>
          </TouchableOpacity>

        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
