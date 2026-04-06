import React, { useState, useRef } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, Alert, Animated, KeyboardAvoidingView, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { 
  ChevronLeft, User, Phone, Mail, FileText, 
  Check, Sparkles 
} from 'lucide-react-native';
import { MotiView } from 'moti';
import * as Haptics from 'expo-haptics';

import { theme } from '@/constants/theme';

export default function CreateClientScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  // Success animation values
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;
  const checkScale = useRef(new Animated.Value(0)).current;

  const isValid = name.trim() && phone.trim();

  const handleCreate = () => {
    if (!isValid) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      Alert.alert('Champs requis', 'Veuillez au moins renseigner le nom et le numéro de téléphone.');
      return;
    }

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setShowSuccess(true);

    // Animate success overlay
    Animated.sequence([
      Animated.parallel([
        Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true, tension: 50, friction: 7 }),
        Animated.timing(opacityAnim, { toValue: 1, useNativeDriver: true, duration: 300 }),
      ]),
      Animated.spring(checkScale, { toValue: 1, useNativeDriver: true, tension: 100, friction: 6, delay: 200 }),
    ]).start();

    // Auto dismiss after 2s
    setTimeout(() => {
      router.back();
    }, 2000);
  };

  // ─── FIELD COMPONENT ──────────────────
  const Field = ({ 
    label, icon: Icon, value, onChange, placeholder, multiline, keyboardType 
  }: { 
    label: string; icon: any; value: string; onChange: (t: string) => void; 
    placeholder: string; multiline?: boolean; keyboardType?: any;
  }) => (
    <View style={{ marginBottom: 18 }}>
      <Text style={{ fontSize: 12, fontWeight: 'bold', color: theme.colors.textTertiary, marginBottom: 8, letterSpacing: 0.3 }}>
        {label}
      </Text>
      <View style={{
        flexDirection: 'row', alignItems: multiline ? 'flex-start' : 'center',
        backgroundColor: theme.colors.surface,
        borderWidth: 1.5, borderColor: theme.colors.borderLight,
        borderRadius: theme.radius.md,
        paddingHorizontal: 14, paddingVertical: multiline ? 14 : 0,
      }}>
        <Icon size={18} color={theme.colors.textTertiary} style={multiline ? { marginTop: 2 } : {}} />
        <TextInput
          value={value}
          onChangeText={onChange}
          placeholder={placeholder}
          placeholderTextColor={theme.colors.textDisabled}
          multiline={multiline}
          numberOfLines={multiline ? 4 : 1}
          keyboardType={keyboardType}
          autoCapitalize={keyboardType === 'email-address' ? 'none' : 'words'}
          style={{
            flex: 1, marginLeft: 12, fontSize: 15, color: theme.colors.ebene,
            paddingVertical: multiline ? 0 : 16,
            textAlignVertical: multiline ? 'top' : 'center',
            minHeight: multiline ? 90 : undefined,
          }}
        />
      </View>
    </View>
  );

  if (showSuccess) {
    return (
      <View style={{ flex: 1, backgroundColor: theme.colors.backgroundWarm, justifyContent: 'center', alignItems: 'center' }}>
        <Animated.View style={{
          opacity: opacityAnim,
          transform: [{ scale: scaleAnim }],
          alignItems: 'center',
        }}>
          <Animated.View style={{
            width: 120, height: 120, borderRadius: 60,
            backgroundColor: theme.colors.success,
            alignItems: 'center', justifyContent: 'center',
            marginBottom: 28,
            transform: [{ scale: checkScale }],
            shadowColor: theme.colors.success, shadowOffset: { width: 0, height: 8 },
            shadowOpacity: 0.3, shadowRadius: 20,
          }}>
            <Check size={56} color="#FFFFFF" strokeWidth={3} />
          </Animated.View>

          <Text style={{ fontFamily: theme.typography.fontAccent, fontSize: 26, color: theme.colors.ebene, marginBottom: 8 }}>
            Fiche créée !
          </Text>
          <Text style={{ fontSize: 15, color: theme.colors.textSecondary, textAlign: 'center', paddingHorizontal: 40, lineHeight: 22 }}>
            La fiche client de « {name} » a été ajoutée à votre répertoire.
          </Text>
        </Animated.View>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.backgroundWarm }}>
      {/* Header */}
      <View style={{
        paddingTop: insets.top + 8, paddingHorizontal: 16, paddingBottom: 16,
        flexDirection: 'row', alignItems: 'center',
      }}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={{
            width: 40, height: 40, borderRadius: 20,
            backgroundColor: theme.colors.surface,
            alignItems: 'center', justifyContent: 'center',
            borderWidth: 1, borderColor: theme.colors.borderLight,
          }}
        >
          <ChevronLeft size={22} color={theme.colors.ebene} />
        </TouchableOpacity>
        <Text style={{ fontFamily: theme.typography.fontDisplay, fontSize: 18, color: theme.colors.ebene, marginLeft: 14 }}>
          Nouveau client
        </Text>
      </View>

      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 140 }} keyboardShouldPersistTaps="handled">
          
          <MotiView
            from={{ opacity: 0, translateY: 10 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 350 }}
          >
            <View style={{
              backgroundColor: theme.colors.ebene,
              borderRadius: theme.radius.md,
              paddingVertical: 12, paddingHorizontal: 20,
              marginBottom: 18, marginTop: 10,
            }}>
              <Text style={{ fontSize: 13, fontWeight: 'bold', color: theme.colors.success, letterSpacing: 0.5 }}>
                INFORMATIONS DU CLIENT
              </Text>
            </View>

            <Field icon={User} label="NOM ET PRÉNOM *" value={name} onChange={setName} placeholder="Ex: Awa Diallo" />
            <Field icon={Phone} label="TÉLÉPHONE *" value={phone} onChange={setPhone} placeholder="Ex: 06 12 34 56 78" keyboardType="phone-pad" />
            <Field icon={Mail} label="EMAIL" value={email} onChange={setEmail} placeholder="Ex: awa@client.com" keyboardType="email-address" />
          </MotiView>

          <MotiView
            from={{ opacity: 0, translateY: 10 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 350, delay: 100 }}
          >
            <View style={{
              backgroundColor: theme.colors.ebene,
              borderRadius: theme.radius.md,
              paddingVertical: 12, paddingHorizontal: 20,
              marginBottom: 18, marginTop: 8,
            }}>
              <Text style={{ fontSize: 13, fontWeight: 'bold', color: theme.colors.success, letterSpacing: 0.5 }}>
                NOTES INTERNES (Privées)
              </Text>
            </View>

            <Field icon={FileText} label="REMARQUES (Optionnel)" value={notes} onChange={setNotes} placeholder="Sensibilité du cuir chevelu, ancienneté des locks, produits évités..." multiline />
          </MotiView>

        </ScrollView>
      </KeyboardAvoidingView>

      {/* ═══ FLOATING CREATE BUTTON ═══ */}
      <View style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        paddingHorizontal: 20, paddingTop: 16,
        paddingBottom: insets.bottom > 0 ? insets.bottom + 8 : 24,
        backgroundColor: theme.colors.surface,
        borderTopWidth: 1, borderTopColor: theme.colors.borderLight,
      }}>
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={handleCreate}
          style={{
            backgroundColor: isValid ? theme.colors.success : theme.colors.borderMedium,
            paddingVertical: 18,
            borderRadius: theme.radius.pill,
            alignItems: 'center',
            flexDirection: 'row', justifyContent: 'center',
          }}
        >
          <Sparkles size={18} color="#FFFFFF" style={{ marginRight: 8 }} />
          <Text style={{ color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' }}>
            Créer la fiche
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
