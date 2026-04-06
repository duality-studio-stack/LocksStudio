import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, TouchableOpacity, TextInput,
  KeyboardAvoidingView, Platform, Keyboard,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  ChevronLeft, Shield, Delete, CheckCircle,
  AlertCircle, User, Scissors,
} from 'lucide-react-native';
import { MotiView, AnimatePresence } from 'moti';
import * as Haptics from 'expo-haptics';

import { theme } from '@/constants/theme';

// ─── Mock : validation du code ────────────────────────────────────────────────

const VALID_CODE = '483917';

const getRdvInfo = (slotId: string) => ({
  clientName: slotId === '3' ? 'Jasmina Duality' : slotId === '1' ? 'Marie Laurent' : 'Karim Benali',
  service: slotId === '3' ? 'Entretien racines' : slotId === '1' ? 'Départ de locks classique' : 'Soin détox complet',
  prix: slotId === '3' ? '60 €' : slotId === '1' ? '180 €' : '55 €',
  duree: slotId === '3' ? '2h' : slotId === '1' ? '4h' : '1h30',
});

// ─── Pavé numérique ───────────────────────────────────────────────────────────

const PAD_KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'del'];

// ─── Écran ────────────────────────────────────────────────────────────────────

export default function ProSaisieCodeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { slotId, clientName: paramClientName, service: paramService, prix: paramPrix } = useLocalSearchParams<{
    slotId: string;
    clientName: string;
    service: string;
    prix: string;
  }>();

  const rdv = getRdvInfo(slotId ?? '3');
  const clientName = paramClientName ?? rdv.clientName;
  const service = paramService ?? rdv.service;
  const prix = paramPrix ?? rdv.prix;

  const [code, setCode] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [shake, setShake] = useState(false);

  // Validation automatique dès 6 chiffres
  useEffect(() => {
    if (code.length === 6) {
      validateCode(code);
    } else if (status === 'error') {
      setStatus('idle');
    }
  }, [code]);

  function validateCode(input: string) {
    if (input === VALID_CODE) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setStatus('success');
      setTimeout(() => {
        router.replace({
          pathname: '/pro-prestation-validee',
          params: { slotId: slotId ?? '3', clientName, service, prix },
        });
      }, 800);
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      setStatus('error');
      setShake(true);
      setCode('');
      setTimeout(() => setShake(false), 500);
    }
  }

  function pressKey(key: string) {
    if (status === 'success') return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    if (key === 'del') {
      setCode(prev => prev.slice(0, -1));
    } else if (key === '' ) {
      return;
    } else if (code.length < 6) {
      setCode(prev => prev + key);
    }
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
            <Text style={{ fontFamily: theme.typography.fontDisplay, fontSize: 17, color: theme.colors.ebene }}>
              Fin de prestation
            </Text>
            <Text style={{ fontSize: 12, color: theme.colors.textTertiary, marginTop: 2 }}>
              Saisissez le code donné par le client
            </Text>
          </View>
        </View>

        {/* ── Contenu ── */}
        <View style={{ flex: 1, paddingHorizontal: 24, paddingTop: 28 }}>

          {/* Récap prestation */}
          <MotiView
            from={{ opacity: 0, translateY: 8 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 280 }}
            style={{
              flexDirection: 'row', alignItems: 'center',
              backgroundColor: theme.colors.ebene,
              borderRadius: theme.radius.md,
              padding: 16, marginBottom: 36,
            }}
          >
            <View style={{
              width: 44, height: 44, borderRadius: 22,
              backgroundColor: 'rgba(255,255,255,0.1)',
              alignItems: 'center', justifyContent: 'center', marginRight: 14,
            }}>
              <User size={22} color="#FFFFFF" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 15, fontWeight: 'bold', color: '#FFFFFF' }}>{clientName}</Text>
              <Text style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginTop: 3 }}>{service}</Text>
            </View>
            <View style={{
              alignItems: 'flex-end',
            }}>
              <Text style={{ fontSize: 18, fontWeight: '800', color: theme.colors.brunDore }}>{prix}</Text>
              <View style={{
                marginTop: 4, paddingHorizontal: 8, paddingVertical: 3,
                backgroundColor: 'rgba(107,127,94,0.25)',
                borderRadius: theme.radius.pill,
              }}>
                <Text style={{ fontSize: 10, fontWeight: 'bold', color: theme.colors.success }}>EN COURS</Text>
              </View>
            </View>
          </MotiView>

          {/* Label */}
          <MotiView
            from={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ type: 'timing', duration: 280, delay: 100 }}
            style={{ alignItems: 'center', marginBottom: 28 }}
          >
            <View style={{
              flexDirection: 'row', alignItems: 'center',
              backgroundColor: theme.colors.ivoire,
              borderRadius: theme.radius.pill,
              paddingHorizontal: 16, paddingVertical: 8,
              marginBottom: 10,
            }}>
              <Shield size={13} color={theme.colors.brunDore} />
              <Text style={{ fontSize: 12, fontWeight: 'bold', color: theme.colors.brunDore, marginLeft: 7, letterSpacing: 0.3 }}>
                CODE À 6 CHIFFRES
              </Text>
            </View>
            <Text style={{ fontSize: 13, color: theme.colors.textTertiary, textAlign: 'center' }}>
              Demandez le code de prestation à votre cliente
            </Text>
          </MotiView>

          {/* Affichage du code saisi */}
          <MotiView
            animate={shake ? { translateX: [-12, 12, -8, 8, -4, 4, 0] } : { translateX: 0 }}
            transition={{ type: 'timing', duration: 400 }}
            style={{ alignItems: 'center', marginBottom: 12 }}
          >
            <View style={{ flexDirection: 'row', gap: 10 }}>
              {Array.from({ length: 6 }).map((_, i) => {
                const filled = i < code.length;
                const isActive = i === code.length;
                const isError = status === 'error';
                const isSuccess = status === 'success' && filled;

                return (
                  <View
                    key={i}
                    style={{
                      width: 46, height: 58,
                      borderRadius: theme.radius.md,
                      borderWidth: 2,
                      borderColor: isSuccess
                        ? theme.colors.success
                        : isError
                          ? theme.colors.error
                          : isActive
                            ? theme.colors.ebene
                            : filled
                              ? theme.colors.brunDore
                              : theme.colors.borderLight,
                      backgroundColor: isSuccess
                        ? theme.colors.successLight
                        : isError
                          ? theme.colors.errorLight
                          : filled
                            ? theme.colors.ebene
                            : theme.colors.surface,
                      alignItems: 'center', justifyContent: 'center',
                    }}
                  >
                    {filled ? (
                      isSuccess ? (
                        <CheckCircle size={20} color={theme.colors.success} />
                      ) : (
                        <Text style={{
                          fontSize: 26, fontWeight: '800',
                          color: isError ? theme.colors.error : '#FFFFFF',
                          fontFamily: theme.typography.fontDisplay,
                        }}>
                          {code[i]}
                        </Text>
                      )
                    ) : isActive ? (
                      <View style={{
                        width: 2, height: 28, borderRadius: 1,
                        backgroundColor: theme.colors.ebene,
                        opacity: 0.6,
                      }} />
                    ) : null}
                  </View>
                );
              })}
            </View>
          </MotiView>

          {/* Message feedback */}
          <AnimatePresence>
            {status === 'error' && (
              <MotiView
                from={{ opacity: 0, translateY: -4 }}
                animate={{ opacity: 1, translateY: 0 }}
                exit={{ opacity: 0 }}
                transition={{ type: 'timing', duration: 200 }}
                style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 8 }}
              >
                <AlertCircle size={14} color={theme.colors.error} />
                <Text style={{ fontSize: 13, color: theme.colors.error, fontWeight: '600', marginLeft: 6 }}>
                  Code incorrect — réessayez
                </Text>
              </MotiView>
            )}
            {status === 'success' && (
              <MotiView
                from={{ opacity: 0, translateY: -4 }}
                animate={{ opacity: 1, translateY: 0 }}
                exit={{ opacity: 0 }}
                transition={{ type: 'timing', duration: 200 }}
                style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 8 }}
              >
                <CheckCircle size={14} color={theme.colors.success} />
                <Text style={{ fontSize: 13, color: theme.colors.success, fontWeight: '600', marginLeft: 6 }}>
                  Code validé !
                </Text>
              </MotiView>
            )}
          </AnimatePresence>

          {/* ── Pavé numérique ── */}
          <View style={{ flex: 1, justifyContent: 'flex-end', paddingBottom: insets.bottom + 16 }}>
            <View style={{
              flexDirection: 'row', flexWrap: 'wrap',
              marginHorizontal: -6,
            }}>
              {PAD_KEYS.map((key, i) => {
                const isEmpty = key === '';
                const isDel = key === 'del';
                return (
                  <View key={i} style={{ width: '33.33%', paddingHorizontal: 6, marginBottom: 12 }}>
                    {isEmpty ? (
                      <View style={{ height: 64 }} />
                    ) : (
                      <TouchableOpacity
                        activeOpacity={isDel ? 0.6 : 0.75}
                        onPress={() => pressKey(key)}
                        style={{
                          height: 64,
                          borderRadius: theme.radius.md,
                          backgroundColor: isDel ? theme.colors.ivoire : theme.colors.surface,
                          borderWidth: 1.5,
                          borderColor: isDel ? theme.colors.borderMedium : theme.colors.borderLight,
                          alignItems: 'center', justifyContent: 'center',
                          shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
                          shadowOpacity: 0.04, shadowRadius: 4, elevation: 2,
                        }}
                      >
                        {isDel ? (
                          <Delete size={20} color={theme.colors.textSecondary} />
                        ) : (
                          <Text style={{
                            fontSize: 26, fontWeight: '600',
                            color: theme.colors.ebene,
                            fontFamily: theme.typography.fontDisplay,
                          }}>
                            {key}
                          </Text>
                        )}
                      </TouchableOpacity>
                    )}
                  </View>
                );
              })}
            </View>
          </View>

        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
