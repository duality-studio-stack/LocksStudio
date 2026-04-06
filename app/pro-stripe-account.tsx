import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  TextInput, KeyboardAvoidingView, Platform, Alert, Modal,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  ChevronLeft, CreditCard, Check, AlertCircle, Shield,
  Building2, User, Hash, Landmark, ExternalLink, RefreshCw,
  Lock, CheckCircle, ChevronRight,
} from 'lucide-react-native';
import { MotiView } from 'moti';
import * as Haptics from 'expo-haptics';

import { theme } from '@/constants/theme';

// ─── États du compte Stripe ────────────────────────────────────────────────────

type StripeStatus = 'non_connecte' | 'en_attente' | 'verifie' | 'suspendu';

// ─── Mock données compte ──────────────────────────────────────────────────────

const COMPTE_MOCK = {
  status: 'verifie' as StripeStatus,
  titulaire: 'Awa Diallo',
  iban: 'FR76 3000 6000 0112 3456 7890 189',
  ibanMasque: 'FR76 •••• •••• •••• •••• •••• 189',
  bic: 'AGRIFRPPXXX',
  banque: 'Crédit Agricole',
  dateConnexion: '14 Janvier 2025',
  prochainVirement: '15 Avril 2025',
  soldeEnAttente: '480,00 €',
  totalVire: '2 340,00 €',
};

const STATUS_CONFIG: Record<StripeStatus, { label: string; color: string; bg: string; icon: any; desc: string }> = {
  non_connecte: {
    label: 'Non connecté',
    color: theme.colors.textTertiary,
    bg: theme.colors.creme,
    icon: AlertCircle,
    desc: 'Connectez votre compte bancaire pour recevoir vos paiements.',
  },
  en_attente: {
    label: 'Vérification en cours',
    color: theme.colors.warning,
    bg: theme.colors.warningLight,
    icon: RefreshCw,
    desc: 'Stripe vérifie votre identité. Cela peut prendre 1 à 2 jours ouvrés.',
  },
  verifie: {
    label: 'Compte vérifié',
    color: theme.colors.success,
    bg: theme.colors.successLight,
    icon: CheckCircle,
    desc: 'Votre compte est actif. Les virements sont automatiques tous les 7 jours.',
  },
  suspendu: {
    label: 'Compte suspendu',
    color: theme.colors.error,
    bg: theme.colors.errorLight,
    icon: AlertCircle,
    desc: 'Votre compte a été suspendu. Contactez le support.',
  },
};

// ─── Composant info row ───────────────────────────────────────────────────────

function InfoRow({
  icon: Icon,
  label,
  value,
  isLast,
  isSensitive,
  revealed,
  onToggleReveal,
}: {
  icon: any;
  label: string;
  value: string;
  isLast?: boolean;
  isSensitive?: boolean;
  revealed?: boolean;
  onToggleReveal?: () => void;
}) {
  return (
    <View style={{
      flexDirection: 'row', alignItems: 'center',
      paddingHorizontal: 16, paddingVertical: 14,
      borderBottomWidth: isLast ? 0 : 1,
      borderBottomColor: theme.colors.borderLight,
    }}>
      <View style={{
        width: 34, height: 34, borderRadius: 8,
        backgroundColor: theme.colors.ivoire,
        alignItems: 'center', justifyContent: 'center',
        marginRight: 14,
      }}>
        <Icon size={16} color={theme.colors.brunDore} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 11, color: theme.colors.textTertiary, marginBottom: 2 }}>{label}</Text>
        <Text style={{ fontSize: 14, fontWeight: '600', color: theme.colors.ebene }}>
          {isSensitive && !revealed ? COMPTE_MOCK.ibanMasque : value}
        </Text>
      </View>
      {isSensitive && (
        <TouchableOpacity
          onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); onToggleReveal?.(); }}
          style={{
            paddingHorizontal: 12, paddingVertical: 6,
            borderRadius: theme.radius.pill,
            backgroundColor: theme.colors.ivoire,
            borderWidth: 1, borderColor: theme.colors.borderLight,
          }}
        >
          <Text style={{ fontSize: 11, fontWeight: 'bold', color: theme.colors.brunDore }}>
            {revealed ? 'Masquer' : 'Afficher'}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

// ─── Écran principal ──────────────────────────────────────────────────────────

export default function ProStripeAccountScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const compte = COMPTE_MOCK;
  const statusCfg = STATUS_CONFIG[compte.status];
  const StatusIcon = statusCfg.icon;

  const [ibanRevealed, setIbanRevealed] = useState(false);
  const [showDeconnectModal, setShowDeconnectModal] = useState(false);

  // Formulaire modification IBAN
  const [editMode, setEditMode] = useState(false);
  const [newIban, setNewIban] = useState('');
  const [newBic, setNewBic] = useState('');
  const [newTitulaire, setNewTitulaire] = useState('');
  const [savedEdit, setSavedEdit] = useState(false);

  function handleSaveIban() {
    if (!newIban.trim() || !newBic.trim() || !newTitulaire.trim()) {
      Alert.alert('Champs requis', 'Veuillez remplir tous les champs.');
      return;
    }
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setSavedEdit(true);
    setEditMode(false);
    setTimeout(() => setSavedEdit(false), 3000);
  }

  function handleDeconnect() {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    setShowDeconnectModal(false);
    router.back();
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={{ flex: 1, backgroundColor: theme.colors.backgroundWarm }}>

        {/* ── Header ── */}
        <View style={{
          paddingTop: insets.top + 8,
          paddingHorizontal: 16, paddingBottom: 16,
          flexDirection: 'row', alignItems: 'center',
          backgroundColor: theme.colors.surface,
          borderBottomWidth: 1, borderBottomColor: theme.colors.borderLight,
        }}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={{
              width: 40, height: 40, borderRadius: 20,
              backgroundColor: theme.colors.backgroundWarm,
              alignItems: 'center', justifyContent: 'center',
              borderWidth: 1, borderColor: theme.colors.borderLight,
              marginRight: 14,
            }}
          >
            <ChevronLeft size={22} color={theme.colors.ebene} />
          </TouchableOpacity>
          <View style={{ flex: 1 }}>
            <Text style={{ fontFamily: theme.typography.fontDisplay, fontSize: 18, color: theme.colors.ebene }}>
              Compte Stripe
            </Text>
            <Text style={{ fontSize: 12, color: theme.colors.textTertiary, marginTop: 2 }}>
              Réception des paiements
            </Text>
          </View>
          <View style={{
            paddingHorizontal: 10, paddingVertical: 5,
            borderRadius: theme.radius.pill,
            backgroundColor: statusCfg.bg,
          }}>
            <Text style={{ fontSize: 11, fontWeight: 'bold', color: statusCfg.color }}>
              {statusCfg.label}
            </Text>
          </View>
        </View>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 20, paddingBottom: 60 }}
          keyboardShouldPersistTaps="handled"
        >

          {/* ── Banner statut ── */}
          <MotiView
            from={{ opacity: 0, translateY: 8 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 300 }}
            style={{
              flexDirection: 'row', alignItems: 'center',
              backgroundColor: statusCfg.bg,
              borderRadius: theme.radius.md,
              borderWidth: 1.5, borderColor: statusCfg.color + '40',
              padding: 16, marginBottom: 24,
            }}
          >
            <View style={{
              width: 44, height: 44, borderRadius: 22,
              backgroundColor: statusCfg.color + '20',
              alignItems: 'center', justifyContent: 'center', marginRight: 14,
            }}>
              <StatusIcon size={22} color={statusCfg.color} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 14, fontWeight: 'bold', color: statusCfg.color }}>{statusCfg.label}</Text>
              <Text style={{ fontSize: 12, color: theme.colors.textSecondary, marginTop: 3, lineHeight: 18 }}>
                {statusCfg.desc}
              </Text>
            </View>
          </MotiView>

          {/* ── Stats solde ── */}
          {compte.status === 'verifie' && (
            <MotiView
              from={{ opacity: 0, translateY: 8 }}
              animate={{ opacity: 1, translateY: 0 }}
              transition={{ type: 'timing', duration: 300, delay: 80 }}
              style={{ marginBottom: 24 }}
            >
              <View style={{
                backgroundColor: theme.colors.ebene,
                borderRadius: theme.radius.md,
                padding: 20,
              }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 }}>
                  <View style={{ alignItems: 'center', flex: 1 }}>
                    <Text style={{ fontSize: 24, fontWeight: '800', color: '#FFFFFF', letterSpacing: -0.5 }}>
                      {compte.soldeEnAttente}
                    </Text>
                    <Text style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', marginTop: 4 }}>
                      En attente de virement
                    </Text>
                  </View>
                  <View style={{ width: 1, backgroundColor: 'rgba(255,255,255,0.1)' }} />
                  <View style={{ alignItems: 'center', flex: 1 }}>
                    <Text style={{ fontSize: 24, fontWeight: '800', color: theme.colors.success, letterSpacing: -0.5 }}>
                      {compte.totalVire}
                    </Text>
                    <Text style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', marginTop: 4 }}>
                      Total viré
                    </Text>
                  </View>
                </View>
                <View style={{
                  flexDirection: 'row', alignItems: 'center',
                  backgroundColor: 'rgba(107,127,94,0.15)',
                  borderRadius: theme.radius.sm,
                  paddingHorizontal: 14, paddingVertical: 10,
                }}>
                  <RefreshCw size={13} color={theme.colors.success} />
                  <Text style={{ fontSize: 12, color: theme.colors.success, marginLeft: 8, fontWeight: '600' }}>
                    Prochain virement : {compte.prochainVirement}
                  </Text>
                </View>
              </View>
            </MotiView>
          )}

          {/* ── Infos bancaires ── */}
          <MotiView
            from={{ opacity: 0, translateY: 8 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 300, delay: 160 }}
            style={{ marginBottom: 24 }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
              <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: theme.colors.brunDore, marginRight: 8 }} />
              <Text style={{ fontSize: 13, fontWeight: 'bold', color: theme.colors.brunDore, letterSpacing: 0.5 }}>
                COORDONNÉES BANCAIRES
              </Text>
            </View>

            <View style={{
              backgroundColor: theme.colors.surface,
              borderRadius: theme.radius.md,
              borderWidth: 1.5, borderColor: theme.colors.borderLight,
              overflow: 'hidden',
            }}>
              <InfoRow icon={User} label="Titulaire du compte" value={compte.titulaire} />
              <InfoRow
                icon={Hash}
                label="IBAN"
                value={compte.iban}
                isSensitive
                revealed={ibanRevealed}
                onToggleReveal={() => setIbanRevealed(v => !v)}
              />
              <InfoRow icon={Landmark} label="BIC / SWIFT" value={compte.bic} />
              <InfoRow icon={Building2} label="Banque" value={compte.banque} isLast />
            </View>

            <View style={{
              flexDirection: 'row', alignItems: 'center',
              marginTop: 10, paddingHorizontal: 4,
            }}>
              <Lock size={11} color={theme.colors.textDisabled} />
              <Text style={{ fontSize: 11, color: theme.colors.textDisabled, marginLeft: 6 }}>
                Données chiffrées et sécurisées par Stripe. LockStudio n'a pas accès à votre IBAN complet.
              </Text>
            </View>
          </MotiView>

          {/* ── Modifier IBAN ── */}
          <MotiView
            from={{ opacity: 0, translateY: 8 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 300, delay: 240 }}
            style={{ marginBottom: 24 }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
              <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: theme.colors.success, marginRight: 8 }} />
              <Text style={{ fontSize: 13, fontWeight: 'bold', color: theme.colors.success, letterSpacing: 0.5 }}>
                MODIFIER LES COORDONNÉES
              </Text>
            </View>

            {!editMode ? (
              <TouchableOpacity
                activeOpacity={0.85}
                onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); setEditMode(true); }}
                style={{
                  flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
                  backgroundColor: theme.colors.surface,
                  borderRadius: theme.radius.md,
                  borderWidth: 1.5, borderColor: theme.colors.borderLight,
                  paddingVertical: 14,
                }}
              >
                <CreditCard size={18} color={theme.colors.brunDore} />
                <Text style={{ fontSize: 15, fontWeight: '600', color: theme.colors.brunDore, marginLeft: 10 }}>
                  Changer l'IBAN / coordonnées
                </Text>
                <ChevronRight size={16} color={theme.colors.textDisabled} style={{ marginLeft: 8 }} />
              </TouchableOpacity>
            ) : (
              <View style={{
                backgroundColor: theme.colors.surface,
                borderRadius: theme.radius.md,
                borderWidth: 1.5, borderColor: theme.colors.borderLight,
                overflow: 'hidden',
              }}>
                {/* En-tête formulaire */}
                <View style={{
                  paddingHorizontal: 16, paddingVertical: 12,
                  backgroundColor: theme.colors.ivoire,
                  borderBottomWidth: 1, borderBottomColor: theme.colors.borderLight,
                  flexDirection: 'row', alignItems: 'center',
                }}>
                  <CreditCard size={15} color={theme.colors.brunDore} />
                  <Text style={{ fontSize: 13, fontWeight: 'bold', color: theme.colors.brunDore, marginLeft: 8 }}>
                    Nouveau RIB
                  </Text>
                </View>

                {/* Champs */}
                {[
                  { label: 'Titulaire du compte', value: newTitulaire, setter: setNewTitulaire, placeholder: 'Nom complet' },
                  { label: 'IBAN', value: newIban, setter: setNewIban, placeholder: 'FR76 XXXX XXXX XXXX XXXX XXXX XXX' },
                  { label: 'BIC / SWIFT', value: newBic, setter: setNewBic, placeholder: 'Ex : AGRIFRPPXXX' },
                ].map((field, i, arr) => (
                  <View
                    key={field.label}
                    style={{
                      paddingHorizontal: 16, paddingVertical: 14,
                      borderBottomWidth: i < arr.length - 1 ? 1 : 0,
                      borderBottomColor: theme.colors.borderLight,
                    }}
                  >
                    <Text style={{ fontSize: 11, color: theme.colors.textTertiary, marginBottom: 6 }}>{field.label}</Text>
                    <TextInput
                      placeholder={field.placeholder}
                      placeholderTextColor={theme.colors.textDisabled}
                      value={field.value}
                      onChangeText={field.setter}
                      autoCapitalize="characters"
                      style={{
                        fontSize: 14, fontWeight: '600', color: theme.colors.ebene,
                      }}
                    />
                  </View>
                ))}

                {/* Actions formulaire */}
                <View style={{
                  flexDirection: 'row', gap: 10,
                  padding: 16,
                  borderTopWidth: 1, borderTopColor: theme.colors.borderLight,
                  backgroundColor: theme.colors.backgroundWarm,
                }}>
                  <TouchableOpacity
                    onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); setEditMode(false); }}
                    style={{
                      flex: 1, paddingVertical: 12,
                      borderRadius: theme.radius.pill,
                      backgroundColor: theme.colors.ivoire,
                      alignItems: 'center',
                      borderWidth: 1, borderColor: theme.colors.borderLight,
                    }}
                  >
                    <Text style={{ fontSize: 14, fontWeight: 'bold', color: theme.colors.textSecondary }}>Annuler</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={handleSaveIban}
                    style={{
                      flex: 2, paddingVertical: 12,
                      borderRadius: theme.radius.pill,
                      backgroundColor: theme.colors.ebene,
                      alignItems: 'center',
                      flexDirection: 'row', justifyContent: 'center',
                    }}
                  >
                    <Shield size={14} color="#FFFFFF" />
                    <Text style={{ fontSize: 14, fontWeight: 'bold', color: '#FFFFFF', marginLeft: 8 }}>
                      Enregistrer l'IBAN
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}

            {savedEdit && (
              <MotiView
                from={{ opacity: 0, translateY: -4 }}
                animate={{ opacity: 1, translateY: 0 }}
                transition={{ type: 'timing', duration: 200 }}
                style={{
                  flexDirection: 'row', alignItems: 'center',
                  marginTop: 10, paddingHorizontal: 14, paddingVertical: 10,
                  backgroundColor: theme.colors.successLight,
                  borderRadius: theme.radius.sm,
                }}
              >
                <Check size={14} color={theme.colors.success} />
                <Text style={{ fontSize: 13, fontWeight: '600', color: theme.colors.success, marginLeft: 8 }}>
                  Demande de modification envoyée à Stripe.
                </Text>
              </MotiView>
            )}
          </MotiView>

          {/* ── Accès Stripe Dashboard ── */}
          <MotiView
            from={{ opacity: 0, translateY: 8 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 300, delay: 320 }}
            style={{ marginBottom: 24 }}
          >
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
              style={{
                flexDirection: 'row', alignItems: 'center',
                backgroundColor: '#635BFF',
                borderRadius: theme.radius.md,
                padding: 16,
              }}
            >
              <View style={{
                width: 40, height: 40, borderRadius: 10,
                backgroundColor: 'rgba(255,255,255,0.15)',
                alignItems: 'center', justifyContent: 'center', marginRight: 14,
              }}>
                <CreditCard size={20} color="#FFFFFF" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 15, fontWeight: 'bold', color: '#FFFFFF' }}>
                  Accéder au Dashboard Stripe
                </Text>
                <Text style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)', marginTop: 2 }}>
                  Gérer vos paiements en détail
                </Text>
              </View>
              <ExternalLink size={18} color="rgba(255,255,255,0.7)" />
            </TouchableOpacity>
          </MotiView>

          {/* ── Historique rapide ── */}
          <MotiView
            from={{ opacity: 0, translateY: 8 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 300, delay: 360 }}
            style={{ marginBottom: 24 }}
          >
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); router.push('/pro-virements'); }}
              style={{
                flexDirection: 'row', alignItems: 'center',
                backgroundColor: theme.colors.surface,
                borderRadius: theme.radius.md,
                borderWidth: 1.5, borderColor: theme.colors.borderLight,
                padding: 16,
              }}
            >
              <View style={{
                width: 40, height: 40, borderRadius: 10,
                backgroundColor: theme.colors.ivoire,
                alignItems: 'center', justifyContent: 'center', marginRight: 14,
              }}>
                <Landmark size={20} color={theme.colors.brunDore} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 15, fontWeight: '600', color: theme.colors.ebene }}>
                  Historique des virements
                </Text>
                <Text style={{ fontSize: 12, color: theme.colors.textTertiary, marginTop: 2 }}>
                  Connecté depuis le {compte.dateConnexion}
                </Text>
              </View>
              <ChevronRight size={18} color={theme.colors.textDisabled} />
            </TouchableOpacity>
          </MotiView>

          {/* ── Déconnecter Stripe ── */}
          <MotiView
            from={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ type: 'timing', duration: 300, delay: 400 }}
          >
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); setShowDeconnectModal(true); }}
              style={{
                flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
                paddingVertical: 14,
                borderRadius: theme.radius.md,
                borderWidth: 1.5, borderColor: theme.colors.error,
                backgroundColor: theme.colors.errorLight,
              }}
            >
              <Text style={{ fontSize: 14, fontWeight: '600', color: theme.colors.error }}>
                Déconnecter Stripe
              </Text>
            </TouchableOpacity>
          </MotiView>

        </ScrollView>

        {/* ── Modal déconnexion ── */}
        <Modal transparent visible={showDeconnectModal} animationType="fade">
          <View style={{
            flex: 1, backgroundColor: 'rgba(0,0,0,0.5)',
            alignItems: 'center', justifyContent: 'center',
            paddingHorizontal: 30,
          }}>
            <MotiView
              from={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 220 }}
              style={{
                backgroundColor: theme.colors.surface,
                borderRadius: theme.radius.xl,
                padding: 28, width: '100%',
              }}
            >
              <View style={{
                width: 60, height: 60, borderRadius: 30,
                backgroundColor: theme.colors.errorLight,
                alignItems: 'center', justifyContent: 'center',
                alignSelf: 'center', marginBottom: 18,
              }}>
                <AlertCircle size={30} color={theme.colors.error} />
              </View>
              <Text style={{
                fontFamily: theme.typography.fontAccent,
                fontSize: 20, color: theme.colors.ebene,
                textAlign: 'center', marginBottom: 10,
              }}>
                Déconnecter Stripe ?
              </Text>
              <Text style={{ fontSize: 14, color: theme.colors.textTertiary, textAlign: 'center', lineHeight: 22, marginBottom: 24 }}>
                Vous ne pourrez plus recevoir de paiements. Les virements en attente seront maintenus.
              </Text>
              <View style={{ flexDirection: 'row', gap: 12 }}>
                <TouchableOpacity
                  onPress={() => setShowDeconnectModal(false)}
                  style={{
                    flex: 1, paddingVertical: 13,
                    borderRadius: theme.radius.pill,
                    backgroundColor: theme.colors.ivoire,
                    alignItems: 'center',
                  }}
                >
                  <Text style={{ fontSize: 14, fontWeight: 'bold', color: theme.colors.textSecondary }}>Annuler</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={handleDeconnect}
                  style={{
                    flex: 2, paddingVertical: 13,
                    borderRadius: theme.radius.pill,
                    backgroundColor: theme.colors.error,
                    alignItems: 'center',
                  }}
                >
                  <Text style={{ fontSize: 14, fontWeight: 'bold', color: '#FFFFFF' }}>Déconnecter</Text>
                </TouchableOpacity>
              </View>
            </MotiView>
          </View>
        </Modal>

      </View>
    </KeyboardAvoidingView>
  );
}
