import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  Share, Animated, Easing,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  CheckCircle, Calendar, Clock, MapPin, Copy,
  Share2, ChevronRight, Shield, Info, Home,
} from 'lucide-react-native';
import { MotiView } from 'moti';
import * as Haptics from 'expo-haptics';

import { theme } from '@/constants/theme';

// ─── Mock données RDV confirmé ────────────────────────────────────────────────

const getRdvConfirme = (id: string) => ({
  id,
  proName: 'Awa Diallo',
  service: 'Entretien racines',
  date: 'Mercredi 4 Juin 2025',
  time: '10:00',
  duree: '2h',
  location: 'Au salon — 12 rue des Arts, Paris 11e',
  prix: '60 €',
  // Code à 6 chiffres unique pour cette prestation
  codePrestation: '483 917',
  codeRaw: '483917',
  expiresAt: '4 Juin 2025 à 12:00',
});

// ─── Digit animé ──────────────────────────────────────────────────────────────

function CodeDigit({ digit, index }: { digit: string; index: number }) {
  return (
    <MotiView
      from={{ opacity: 0, scale: 0.5, translateY: 20 }}
      animate={{ opacity: 1, scale: 1, translateY: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 600 + index * 80 }}
      style={{
        width: digit === ' ' ? 14 : 50,
        height: digit === ' ' ? 50 : 50,
        alignItems: 'center', justifyContent: 'center',
      }}
    >
      {digit === ' ' ? (
        <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: theme.colors.borderMedium }} />
      ) : (
        <View style={{
          width: 50, height: 60,
          backgroundColor: theme.colors.ebene,
          borderRadius: theme.radius.md,
          alignItems: 'center', justifyContent: 'center',
          shadowColor: '#000', shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.15, shadowRadius: 8, elevation: 6,
        }}>
          <Text style={{
            fontSize: 30, fontWeight: '800', color: '#FFFFFF',
            letterSpacing: -1, fontFamily: theme.typography.fontDisplay,
          }}>
            {digit}
          </Text>
        </View>
      )}
    </MotiView>
  );
}

// ─── Écran principal ──────────────────────────────────────────────────────────

export default function BookingConfirmationScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const rdv = getRdvConfirme(id ?? '1');
  const digits = rdv.codePrestation.split('');

  const [copied, setCopied] = useState(false);

  // Pulse animation sur le code
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.03, duration: 900, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 900, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, []);

  function handleCopy() {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }

  async function handleShare() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    await Share.share({
      message: `Mon code de prestation LockStudio : ${rdv.codePrestation}\nRDV avec ${rdv.proName} — ${rdv.date} à ${rdv.time}\nService : ${rdv.service}`,
    });
  }

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.backgroundWarm }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 120, paddingTop: insets.top + 20 }}
      >

        {/* ── Check animé ── */}
        <MotiView
          from={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 240, damping: 16 }}
          style={{ alignItems: 'center', marginBottom: 8 }}
        >
          <View style={{
            width: 80, height: 80, borderRadius: 40,
            backgroundColor: theme.colors.successLight,
            alignItems: 'center', justifyContent: 'center',
          }}>
            <CheckCircle size={44} color={theme.colors.success} />
          </View>
        </MotiView>

        {/* ── Titre ── */}
        <MotiView
          from={{ opacity: 0, translateY: 8 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 350, delay: 200 }}
          style={{ alignItems: 'center', paddingHorizontal: 30, marginBottom: 32 }}
        >
          <Text style={{
            fontFamily: theme.typography.fontAccent,
            fontSize: 26, color: theme.colors.ebene,
            textAlign: 'center', marginBottom: 8,
          }}>
            Réservation confirmée !
          </Text>
          <Text style={{ fontSize: 14, color: theme.colors.textTertiary, textAlign: 'center', lineHeight: 22 }}>
            Conservez ce code. Vous devrez le donner à votre coiffeuse à la fin de la séance pour valider le paiement.
          </Text>
        </MotiView>

        {/* ── Code de prestation ── */}
        <MotiView
          from={{ opacity: 0, translateY: 12 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 350, delay: 350 }}
          style={{ marginHorizontal: 20, marginBottom: 20 }}
        >
          <View style={{
            backgroundColor: theme.colors.surface,
            borderRadius: theme.radius.lg,
            borderWidth: 2, borderColor: theme.colors.brunDore + '60',
            padding: 24,
            alignItems: 'center',
            shadowColor: theme.colors.brunDore,
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.08, shadowRadius: 12, elevation: 4,
          }}>
            {/* Label */}
            <View style={{
              flexDirection: 'row', alignItems: 'center',
              backgroundColor: theme.colors.ivoire,
              borderRadius: theme.radius.pill,
              paddingHorizontal: 14, paddingVertical: 6,
              marginBottom: 24,
            }}>
              <Shield size={12} color={theme.colors.brunDore} />
              <Text style={{ fontSize: 11, fontWeight: 'bold', color: theme.colors.brunDore, marginLeft: 6, letterSpacing: 0.5 }}>
                CODE DE FIN DE PRESTATION
              </Text>
            </View>

            {/* Digits */}
            <Animated.View style={{
              flexDirection: 'row', alignItems: 'center',
              marginBottom: 24,
              transform: [{ scale: pulseAnim }],
            }}>
              {digits.map((d, i) => (
                <CodeDigit key={i} digit={d} index={i} />
              ))}
            </Animated.View>

            {/* Expire info */}
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 20 }}>
              <Clock size={12} color={theme.colors.textDisabled} />
              <Text style={{ fontSize: 12, color: theme.colors.textDisabled, marginLeft: 6 }}>
                Valide jusqu'au {rdv.expiresAt}
              </Text>
            </View>

            {/* Actions code */}
            <View style={{ flexDirection: 'row', gap: 10, width: '100%' }}>
              <TouchableOpacity
                onPress={handleCopy}
                style={{
                  flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
                  paddingVertical: 12,
                  borderRadius: theme.radius.pill,
                  backgroundColor: copied ? theme.colors.successLight : theme.colors.ivoire,
                  borderWidth: 1.5,
                  borderColor: copied ? theme.colors.success : theme.colors.borderLight,
                }}
              >
                {copied
                  ? <CheckCircle size={14} color={theme.colors.success} />
                  : <Copy size={14} color={theme.colors.brunDore} />
                }
                <Text style={{
                  fontSize: 13, fontWeight: 'bold', marginLeft: 7,
                  color: copied ? theme.colors.success : theme.colors.brunDore,
                }}>
                  {copied ? 'Copié !' : 'Copier'}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={handleShare}
                style={{
                  flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
                  paddingVertical: 12,
                  borderRadius: theme.radius.pill,
                  backgroundColor: theme.colors.ebene,
                }}
              >
                <Share2 size={14} color="#FFFFFF" />
                <Text style={{ fontSize: 13, fontWeight: 'bold', color: '#FFFFFF', marginLeft: 7 }}>
                  Partager
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </MotiView>

        {/* ── Comment ça marche ── */}
        <MotiView
          from={{ opacity: 0, translateY: 8 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 300, delay: 500 }}
          style={{ marginHorizontal: 20, marginBottom: 24 }}
        >
          <View style={{
            flexDirection: 'row', alignItems: 'flex-start',
            backgroundColor: theme.colors.ivoire,
            borderRadius: theme.radius.md,
            borderWidth: 1, borderColor: theme.colors.borderLight,
            padding: 14,
          }}>
            <Info size={16} color={theme.colors.brunDore} style={{ marginTop: 1 }} />
            <View style={{ flex: 1, marginLeft: 10 }}>
              <Text style={{ fontSize: 13, fontWeight: 'bold', color: theme.colors.brunDore, marginBottom: 6 }}>
                Comment ça marche ?
              </Text>
              {[
                'Présentez ce code à la fin de votre séance',
                'Votre coiffeuse le saisit dans son application',
                'Le paiement est validé et elle peut créer votre ordonnance',
              ].map((step, i) => (
                <View key={i} style={{ flexDirection: 'row', alignItems: 'flex-start', marginBottom: i < 2 ? 6 : 0 }}>
                  <View style={{
                    width: 18, height: 18, borderRadius: 9,
                    backgroundColor: theme.colors.brunDore,
                    alignItems: 'center', justifyContent: 'center',
                    marginRight: 8, marginTop: 1,
                  }}>
                    <Text style={{ fontSize: 10, fontWeight: 'bold', color: '#FFFFFF' }}>{i + 1}</Text>
                  </View>
                  <Text style={{ fontSize: 12, color: theme.colors.textSecondary, flex: 1, lineHeight: 18 }}>{step}</Text>
                </View>
              ))}
            </View>
          </View>
        </MotiView>

        {/* ── Récap RDV ── */}
        <MotiView
          from={{ opacity: 0, translateY: 8 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 300, delay: 600 }}
          style={{ marginHorizontal: 20, marginBottom: 8 }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
            <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: theme.colors.success, marginRight: 8 }} />
            <Text style={{ fontSize: 13, fontWeight: 'bold', color: theme.colors.success, letterSpacing: 0.5 }}>
              VOTRE RENDEZ-VOUS
            </Text>
          </View>

          <View style={{
            backgroundColor: theme.colors.surface,
            borderRadius: theme.radius.md,
            borderWidth: 1.5, borderColor: theme.colors.borderLight,
            overflow: 'hidden',
          }}>
            {/* Pro header */}
            <View style={{
              flexDirection: 'row', alignItems: 'center',
              padding: 16, backgroundColor: theme.colors.ebene,
            }}>
              <View style={{
                width: 40, height: 40, borderRadius: 20,
                backgroundColor: 'rgba(255,255,255,0.1)',
                alignItems: 'center', justifyContent: 'center', marginRight: 12,
              }}>
                <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#FFFFFF' }}>
                  {rdv.proName.charAt(0)}
                </Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 15, fontWeight: 'bold', color: '#FFFFFF' }}>{rdv.proName}</Text>
                <Text style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginTop: 2 }}>{rdv.service}</Text>
              </View>
              <Text style={{ fontSize: 16, fontWeight: '800', color: theme.colors.brunDore }}>{rdv.prix}</Text>
            </View>

            {/* Détails */}
            {[
              { icon: Calendar, value: rdv.date },
              { icon: Clock, value: `${rdv.time} — ${rdv.duree}` },
              { icon: MapPin, value: rdv.location },
            ].map((row, i) => {
              const Icon = row.icon;
              return (
                <View key={i} style={{
                  flexDirection: 'row', alignItems: 'center',
                  paddingHorizontal: 16, paddingVertical: 13,
                  borderBottomWidth: i < 2 ? 1 : 0,
                  borderBottomColor: theme.colors.borderLight,
                }}>
                  <Icon size={15} color={theme.colors.brunDore} />
                  <Text style={{ fontSize: 14, color: theme.colors.textSecondary, marginLeft: 12 }}>{row.value}</Text>
                </View>
              );
            })}
          </View>
        </MotiView>

      </ScrollView>

      {/* ── CTA retour accueil ── */}
      <View style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        paddingBottom: insets.bottom + 16,
        paddingTop: 16, paddingHorizontal: 20,
        backgroundColor: theme.colors.surface,
        borderTopWidth: 1, borderTopColor: theme.colors.borderLight,
      }}>
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); router.replace('/(tabs)'); }}
          style={{
            backgroundColor: theme.colors.success,
            borderRadius: theme.radius.pill,
            paddingVertical: 16,
            flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
          }}
        >
          <Home size={18} color="#FFFFFF" />
          <Text style={{ color: '#FFFFFF', fontSize: 16, fontWeight: 'bold', marginLeft: 10 }}>
            Retour à l'accueil
          </Text>
          <ChevronRight size={18} color="rgba(255,255,255,0.6)" style={{ marginLeft: 6 }} />
        </TouchableOpacity>
      </View>
    </View>
  );
}
