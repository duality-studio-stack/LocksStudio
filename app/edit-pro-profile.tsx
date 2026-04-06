import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, Image, KeyboardAvoidingView, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft, Camera, User, MapPin, FileText, Sparkles, Check } from 'lucide-react-native';
import { MotiView } from 'moti';
import * as Haptics from 'expo-haptics';
import * as ImagePicker from 'expo-image-picker';

import { theme } from '@/constants/theme';
import { useAuthStore } from '@/store/auth';

export default function EditProProfileScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const user = useAuthStore(s => s.user);

  const [avatarUri, setAvatarUri] = useState(user?.avatar || 'https://images.unsplash.com/photo-1611432579699-484f7990b127?w=200&h=200&fit=crop&crop=face');
  const [name, setName] = useState(user?.name || '');
  const [location, setLocation] = useState('Lyon 3e');
  const [bio, setBio] = useState('Passionnée de coiffure afro et experte certifiée en locks depuis plus de 5 ans. Je propose un accompagnement personnalisé pour sublimer vos cheveux naturels.');
  const [specialties, setSpecialties] = useState('Entretien, Départ, Soins détox');
  const [saved, setSaved] = useState(false);

  const pickImage = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });
    if (!result.canceled && result.assets[0]) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setAvatarUri(result.assets[0].uri);
    }
  };

  const handleSave = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      router.back();
    }, 1500);
  };

  // ─── FIELD COMPONENT ──────────────────
  const Field = ({ 
    label, icon: Icon, value, onChange, placeholder, multiline 
  }: { 
    label: string; icon: any; value: string; onChange: (t: string) => void; 
    placeholder: string; multiline?: boolean;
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
          Modifier mon profil
        </Text>
      </View>

      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 140 }} keyboardShouldPersistTaps="handled">
          
          {/* Avatar Picker */}
          <MotiView
            from={{ opacity: 0, translateY: 10 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 350 }}
            style={{ alignItems: 'center', marginVertical: 20 }}
          >
            <TouchableOpacity onPress={pickImage} activeOpacity={0.8} style={{ position: 'relative' }}>
              <Image 
                source={{ uri: avatarUri }}
                style={{ width: 100, height: 100, borderRadius: 50, borderWidth: 3, borderColor: theme.colors.successLight }}
              />
              <View style={{
                position: 'absolute', bottom: 0, right: 0,
                width: 32, height: 32, borderRadius: 16,
                backgroundColor: theme.colors.success,
                alignItems: 'center', justifyContent: 'center',
                borderWidth: 2, borderColor: theme.colors.surface,
              }}>
                <Camera size={14} color="#FFFFFF" />
              </View>
            </TouchableOpacity>
            <Text style={{ fontSize: 13, color: theme.colors.textTertiary, marginTop: 12, fontWeight: '600' }}>
              Changer la photo de profil
            </Text>
          </MotiView>

          {/* Form */}
          <MotiView
            from={{ opacity: 0, translateY: 10 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 350, delay: 150 }}
          >
            <View style={{
              backgroundColor: theme.colors.ebene,
              borderRadius: theme.radius.md,
              paddingVertical: 12, paddingHorizontal: 20,
              marginBottom: 18,
            }}>
              <Text style={{ fontSize: 13, fontWeight: 'bold', color: theme.colors.success, letterSpacing: 0.5 }}>
                INFORMATIONS PUBLIQUES
              </Text>
            </View>

            <Field icon={User} label="NOM COMMERCIAL / SALON *" value={name} onChange={setName} placeholder="Nom" />
            <Field icon={MapPin} label="ADRESSE OU VILLE *" value={location} onChange={setLocation} placeholder="Ex: Paris 11e" />
            <Field icon={FileText} label="BIO & PRÉSENTATION" value={bio} onChange={setBio} placeholder="Présentez votre parcours..." multiline />
            <Field icon={Sparkles} label="SPÉCIALITÉS (séparées par des virgules)" value={specialties} onChange={setSpecialties} placeholder="Ex: Micro locks, Sisterlocks" />
          </MotiView>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Save Button */}
      <View style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        paddingHorizontal: 20, paddingTop: 16,
        paddingBottom: insets.bottom > 0 ? insets.bottom + 8 : 24,
        backgroundColor: theme.colors.surface,
        borderTopWidth: 1, borderTopColor: theme.colors.borderLight,
      }}>
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={handleSave}
          style={{
            backgroundColor: saved ? theme.colors.success : theme.colors.ebene,
            paddingVertical: 18,
            borderRadius: theme.radius.pill,
            alignItems: 'center',
            flexDirection: 'row', justifyContent: 'center',
          }}
        >
          {saved && <Check size={18} color="#FFF" strokeWidth={3} style={{ marginRight: 8 }} />}
          <Text style={{ color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' }}>
            {saved ? 'Profil mis à jour' : 'Enregistrer le profil'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
