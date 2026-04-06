import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, Switch, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { 
  ChevronLeft, ChevronRight, User, Mail, Lock, Phone,
  Bell, BellOff, Shield, Trash2, Check, CreditCard
} from 'lucide-react-native';
import { MotiView } from 'moti';
import * as Haptics from 'expo-haptics';

import { theme } from '@/constants/theme';
import { useAuthStore } from '@/store/auth';

export default function SettingsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { user, role } = useAuthStore();

  const [name, setName] = useState(user?.name || 'Utilisateur');
  const [email, setEmail] = useState(user?.email || 'user@example.com');
  const [phone, setPhone] = useState('+33 6 12 34 56 78');
  const [pushNotifs, setPushNotifs] = useState(true);
  const [emailNotifs, setEmailNotifs] = useState(false);
  const [smsNotifs, setSmsNotifs] = useState(true);
  const [saved, setSaved] = useState(false);
  const [editingField, setEditingField] = useState<string | null>(null);

  const handleSave = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setSaved(true);
    setEditingField(null);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleDeleteAccount = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    Alert.alert(
      'Supprimer le compte',
      'Cette action est irréversible. Toutes vos données seront supprimées définitivement.',
      [
        { text: 'Annuler', style: 'cancel' },
        { text: 'Supprimer', style: 'destructive', onPress: () => {} },
      ]
    );
  };

  // ─── FIELD ROW ────────────────────────
  const FieldRow = ({ 
    icon: Icon, label, value, onChange, secure, fieldKey 
  }: { 
    icon: any; label: string; value: string; onChange: (t: string) => void; secure?: boolean; fieldKey: string;
  }) => {
    const isEditing = editingField === fieldKey;
    return (
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          setEditingField(isEditing ? null : fieldKey);
        }}
        style={{
          flexDirection: 'row', alignItems: 'center',
          paddingVertical: 16, paddingHorizontal: 20,
          borderBottomWidth: 1, borderBottomColor: theme.colors.borderLight,
        }}
      >
        <View style={{
          width: 36, height: 36, borderRadius: 8,
          backgroundColor: theme.colors.ivoire,
          alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon size={18} color={theme.colors.brunDore} />
        </View>
        <View style={{ flex: 1, marginLeft: 14 }}>
          <Text style={{ fontSize: 12, color: theme.colors.textTertiary, marginBottom: 2 }}>{label}</Text>
          {isEditing ? (
            <TextInput
              autoFocus
              value={value}
              onChangeText={onChange}
              secureTextEntry={secure}
              style={{ fontSize: 15, fontWeight: '600', color: theme.colors.ebene, padding: 0, margin: 0 }}
              onBlur={() => setEditingField(null)}
            />
          ) : (
            <Text style={{ fontSize: 15, fontWeight: '600', color: theme.colors.ebene }}>
              {secure ? '••••••••' : value}
            </Text>
          )}
        </View>
        {!isEditing && <ChevronRight size={16} color={theme.colors.textDisabled} />}
      </TouchableOpacity>
    );
  };

  // ─── TOGGLE ROW ───────────────────────
  const ToggleRow = ({
    icon: Icon, label, value, onChange, isLast
  }: {
    icon: any; label: string; value: boolean; onChange: (v: boolean) => void; isLast?: boolean;
  }) => (
    <View style={{
      flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
      paddingVertical: 14, paddingHorizontal: 20,
      borderBottomWidth: isLast ? 0 : 1, borderBottomColor: theme.colors.borderLight,
    }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
        <View style={{
          width: 36, height: 36, borderRadius: 8,
          backgroundColor: theme.colors.ivoire,
          alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon size={18} color={theme.colors.brunDore} />
        </View>
        <Text style={{ fontSize: 15, color: theme.colors.ebene, marginLeft: 14 }}>{label}</Text>
      </View>
      <Switch
        value={value}
        onValueChange={(v) => { onChange(v); Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); }}
        trackColor={{ false: theme.colors.borderMedium, true: theme.colors.success }}
        thumbColor="#FFFFFF"
      />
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
          Paramètres du compte
        </Text>
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 140 }}>

        {/* ═══ SECTION: PERSONAL INFO ═══ */}
        <MotiView
          from={{ opacity: 0, translateY: 10 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 350 }}
        >
          <View style={{
            backgroundColor: theme.colors.ebene,
            borderRadius: theme.radius.md,
            paddingVertical: 14, paddingHorizontal: 20,
            marginBottom: 4,
          }}>
            <Text style={{ fontSize: 13, fontWeight: 'bold', color: theme.colors.success, letterSpacing: 0.5 }}>
              INFORMATIONS PERSONNELLES
            </Text>
          </View>
          <View style={{
            backgroundColor: theme.colors.surface,
            borderRadius: theme.radius.md,
            borderWidth: 1.5, borderColor: theme.colors.borderLight,
            overflow: 'hidden', marginBottom: 24,
          }}>
            <FieldRow icon={User} label="Nom complet" value={name} onChange={setName} fieldKey="name" />
            <FieldRow icon={Mail} label="Adresse email" value={email} onChange={setEmail} fieldKey="email" />
            <FieldRow icon={Phone} label="Téléphone" value={phone} onChange={setPhone} fieldKey="phone" />
            <FieldRow icon={Lock} label="Mot de passe" value="monmotdepasse" onChange={() => {}} secure fieldKey="password" />
          </View>
        </MotiView>

        {/* ═══ SECTION: NOTIFICATIONS ═══ */}
        <MotiView
          from={{ opacity: 0, translateY: 10 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 350, delay: 150 }}
        >
          <View style={{
            backgroundColor: theme.colors.ebene,
            borderRadius: theme.radius.md,
            paddingVertical: 14, paddingHorizontal: 20,
            marginBottom: 4,
          }}>
            <Text style={{ fontSize: 13, fontWeight: 'bold', color: theme.colors.success, letterSpacing: 0.5 }}>
              NOTIFICATIONS
            </Text>
          </View>
          <View style={{
            backgroundColor: theme.colors.surface,
            borderRadius: theme.radius.md,
            borderWidth: 1.5, borderColor: theme.colors.borderLight,
            overflow: 'hidden', marginBottom: 24,
          }}>
            <ToggleRow icon={Bell} label="Notifications Push" value={pushNotifs} onChange={setPushNotifs} />
            <ToggleRow icon={Mail} label="Par email" value={emailNotifs} onChange={setEmailNotifs} />
            <ToggleRow icon={Phone} label="Par SMS" value={smsNotifs} onChange={setSmsNotifs} isLast />
          </View>
        </MotiView>

        {/* ═══ SECTION: PRO PAIEMENTS (Uniquement pour PRO) ═══ */}
        {role === 'pro' && (
          <MotiView
            from={{ opacity: 0, translateY: 10 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 350, delay: 200 }}
          >
            <View style={{
              backgroundColor: theme.colors.ebene,
              borderRadius: theme.radius.md,
              paddingVertical: 14, paddingHorizontal: 20,
              marginBottom: 4,
            }}>
              <Text style={{ fontSize: 13, fontWeight: 'bold', color: theme.colors.success, letterSpacing: 0.5 }}>
                PAIEMENTS & FACTURATION
              </Text>
            </View>
            <View style={{
              backgroundColor: theme.colors.surface,
              borderRadius: theme.radius.md,
              borderWidth: 1.5, borderColor: theme.colors.borderLight,
              overflow: 'hidden', marginBottom: 24,
            }}>
              <TouchableOpacity
                onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); router.push('/pro-stripe-account'); }}
                style={{
                  flexDirection: 'row', alignItems: 'center',
                  paddingVertical: 16, paddingHorizontal: 20,
                  borderBottomWidth: 1, borderBottomColor: theme.colors.borderLight,
                }}
              >
                <View style={{
                  width: 36, height: 36, borderRadius: 8,
                  backgroundColor: theme.colors.ivoire,
                  alignItems: 'center', justifyContent: 'center',
                }}>
                  <CreditCard size={18} color={theme.colors.brunDore} />
                </View>
                <View style={{ flex: 1, marginLeft: 14 }}>
                  <Text style={{ fontSize: 15, color: theme.colors.ebene, fontWeight: '600' }}>Compte Stripe (IBAN)</Text>
                  <Text style={{ fontSize: 12, color: theme.colors.success, marginTop: 2 }}>Connecté · Vérifié</Text>
                </View>
                <ChevronRight size={16} color={theme.colors.textDisabled} />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); router.push('/pro-virements'); }}
                style={{
                  flexDirection: 'row', alignItems: 'center',
                  paddingVertical: 16, paddingHorizontal: 20,
                }}
              >
                <View style={{
                  width: 36, height: 36, borderRadius: 8,
                  backgroundColor: theme.colors.ivoire,
                  alignItems: 'center', justifyContent: 'center',
                }}>
                  <Shield size={18} color={theme.colors.brunDore} />
                </View>
                <View style={{ flex: 1, marginLeft: 14 }}>
                  <Text style={{ fontSize: 15, color: theme.colors.ebene, marginLeft: 0 }}>Historique des virements</Text>
                  <Text style={{ fontSize: 12, color: theme.colors.textTertiary, marginTop: 2 }}>2 340,00 € virés au total</Text>
                </View>
                <ChevronRight size={16} color={theme.colors.textDisabled} />
              </TouchableOpacity>
            </View>
          </MotiView>
        )}

        {/* ═══ SECTION: CONFIDENTIALITÉ ═══ */}
        <MotiView
          from={{ opacity: 0, translateY: 10 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 350, delay: 300 }}
        >
          <View style={{
            backgroundColor: theme.colors.ebene,
            borderRadius: theme.radius.md,
            paddingVertical: 14, paddingHorizontal: 20,
            marginBottom: 4,
          }}>
            <Text style={{ fontSize: 13, fontWeight: 'bold', color: theme.colors.success, letterSpacing: 0.5 }}>
              CONFIDENTIALITÉ
            </Text>
          </View>
          <View style={{
            backgroundColor: theme.colors.surface,
            borderRadius: theme.radius.md,
            borderWidth: 1.5, borderColor: theme.colors.borderLight,
            overflow: 'hidden', marginBottom: 24,
          }}>
            <TouchableOpacity style={{
              flexDirection: 'row', alignItems: 'center',
              paddingVertical: 16, paddingHorizontal: 20,
              borderBottomWidth: 1, borderBottomColor: theme.colors.borderLight,
            }}>
              <View style={{
                width: 36, height: 36, borderRadius: 8,
                backgroundColor: theme.colors.ivoire,
                alignItems: 'center', justifyContent: 'center',
              }}>
                <Shield size={18} color={theme.colors.brunDore} />
              </View>
              <Text style={{ fontSize: 15, color: theme.colors.ebene, marginLeft: 14, flex: 1 }}>Politique de confidentialité</Text>
              <ChevronRight size={16} color={theme.colors.textDisabled} />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleDeleteAccount}
              style={{
                flexDirection: 'row', alignItems: 'center',
                paddingVertical: 16, paddingHorizontal: 20,
              }}
            >
              <View style={{
                width: 36, height: 36, borderRadius: 8,
                backgroundColor: theme.colors.errorLight,
                alignItems: 'center', justifyContent: 'center',
              }}>
                <Trash2 size={18} color={theme.colors.error} />
              </View>
              <Text style={{ fontSize: 15, fontWeight: '600', color: theme.colors.error, marginLeft: 14 }}>
                Supprimer mon compte
              </Text>
            </TouchableOpacity>
          </View>
        </MotiView>

      </ScrollView>

      {/* ═══ FLOATING SAVE ═══ */}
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
            {saved ? 'Enregistré !' : 'Enregistrer les modifications'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
