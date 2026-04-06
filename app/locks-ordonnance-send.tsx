import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  TextInput, KeyboardAvoidingView, Platform, Switch,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  ChevronLeft, ChevronRight, Send, CalendarClock,
  Bell, Calendar, Clock, CheckCircle, User,
} from 'lucide-react-native';
import { MotiView } from 'moti';
import * as Haptics from 'expo-haptics';

import { theme } from '@/constants/theme';

// ─── Données mock disponibilités ─────────────────────────────────────────────

const DISPONIBILITES = [
  { id: 'a', label: 'Mer. 4 Juin', slots: ['10:00', '14:00', '17:30'] },
  { id: 'b', label: 'Jeu. 5 Juin', slots: ['09:00', '11:30', '15:00'] },
  { id: 'c', label: 'Sam. 7 Juin', slots: ['10:30', '13:00', '16:00'] },
  { id: 'd', label: 'Lun. 9 Juin', slots: ['09:30', '12:00', '18:00'] },
];

// ─── Écran ────────────────────────────────────────────────────────────────────

export default function LocksOrdonnanceSendScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { clientId, clientName, ordonnanceData } = useLocalSearchParams<{
    clientId: string;
    clientName: string;
    ordonnanceData: string;
  }>();

  // RDV proposition
  const [proposeRdv, setProposeRdv] = useState(true);
  const [selectedDay, setSelectedDay] = useState<string | null>('a');
  const [selectedSlot, setSelectedSlot] = useState<string | null>('10:00');
  const [selectedService, setSelectedService] = useState('Entretien racines');

  // Rappel
  const [rappelActive, setRappelActive] = useState(true);
  const [rappelJours, setRappelJours] = useState('7');

  // Message custom
  const [messagePersonnel, setMessagePersonnel] = useState('');

  const [sent, setSent] = useState(false);

  const availableSlots = DISPONIBILITES.find(d => d.id === selectedDay)?.slots ?? [];

  function handleSend() {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setSent(true);
  }

  if (sent) {
    return (
      <View style={{ flex: 1, backgroundColor: theme.colors.backgroundWarm, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 40 }}>
        <MotiView
          from={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
          style={{ alignItems: 'center' }}
        >
          <View style={{
            width: 88, height: 88, borderRadius: 44,
            backgroundColor: theme.colors.successLight,
            alignItems: 'center', justifyContent: 'center',
            marginBottom: 24,
          }}>
            <CheckCircle size={44} color={theme.colors.success} />
          </View>
          <Text style={{ fontFamily: theme.typography.fontAccent, fontSize: 26, color: theme.colors.ebene, textAlign: 'center', marginBottom: 12 }}>
            Ordonnance envoyée !
          </Text>
          <Text style={{ fontSize: 14, color: theme.colors.textTertiary, textAlign: 'center', lineHeight: 22 }}>
            {clientName ?? 'Votre client'} recevra ses conseils personnalisés
            {proposeRdv && selectedSlot ? ' et pourra valider le prochain rendez-vous' : ''}.
          </Text>
          {rappelActive && (
            <View style={{
              marginTop: 20, flexDirection: 'row', alignItems: 'center',
              backgroundColor: theme.colors.ivoire, borderRadius: theme.radius.pill,
              paddingHorizontal: 16, paddingVertical: 10,
            }}>
              <Bell size={14} color={theme.colors.brunDore} />
              <Text style={{ fontSize: 13, color: theme.colors.brunDore, fontWeight: '600', marginLeft: 8 }}>
                Rappel programmé dans {rappelJours} jours
              </Text>
            </View>
          )}
          <TouchableOpacity
            onPress={() => router.push('/(pro)')}
            style={{
              marginTop: 36, backgroundColor: theme.colors.ebene,
              borderRadius: theme.radius.pill,
              paddingVertical: 14, paddingHorizontal: 48,
            }}
          >
            <Text style={{ color: '#FFFFFF', fontWeight: 'bold', fontSize: 15 }}>Retour au tableau de bord</Text>
          </TouchableOpacity>
        </MotiView>
      </View>
    );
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
          flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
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
            }}
          >
            <ChevronLeft size={22} color={theme.colors.ebene} />
          </TouchableOpacity>
          <View style={{ alignItems: 'center' }}>
            <Text style={{ fontFamily: theme.typography.fontDisplay, fontSize: 17, color: theme.colors.ebene }}>
              Envoi & Rendez-vous
            </Text>
            <Text style={{ fontSize: 12, color: theme.colors.textTertiary, marginTop: 2 }}>
              {clientName ?? 'Client'}
            </Text>
          </View>
          <View style={{ width: 40 }} />
        </View>

        {/* ── Stepper ── */}
        <View style={{
          flexDirection: 'row', alignItems: 'center',
          paddingHorizontal: 20, paddingVertical: 14,
          backgroundColor: theme.colors.surface,
          borderBottomWidth: 1, borderBottomColor: theme.colors.borderLight,
        }}>
          {[
            { n: '1', label: 'Conseils', active: false },
            { n: '2', label: 'Envoi', active: true },
          ].map((step, i) => (
            <React.Fragment key={step.n}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={{
                  width: 28, height: 28, borderRadius: 14,
                  backgroundColor: step.active ? theme.colors.ebene : theme.colors.success,
                  alignItems: 'center', justifyContent: 'center',
                }}>
                  <Text style={{ fontSize: 13, fontWeight: 'bold', color: '#FFFFFF' }}>
                    {step.active ? step.n : '✓'}
                  </Text>
                </View>
                <Text style={{
                  fontSize: 13,
                  fontWeight: step.active ? 'bold' : '400',
                  color: step.active ? theme.colors.ebene : theme.colors.success,
                  marginLeft: 8,
                }}>
                  {step.label}
                </Text>
              </View>
              {i < 1 && (
                <ChevronRight size={16} color={theme.colors.borderMedium} style={{ marginHorizontal: 12 }} />
              )}
            </React.Fragment>
          ))}
        </View>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 20, paddingBottom: 140 }}
          keyboardShouldPersistTaps="handled"
        >

          {/* ── Résumé client ── */}
          <MotiView
            from={{ opacity: 0, translateY: 8 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 280 }}
            style={{
              flexDirection: 'row', alignItems: 'center',
              backgroundColor: theme.colors.ebene,
              borderRadius: theme.radius.md,
              padding: 16, marginBottom: 24,
            }}
          >
            <View style={{
              width: 44, height: 44, borderRadius: 22,
              backgroundColor: 'rgba(255,255,255,0.1)',
              alignItems: 'center', justifyContent: 'center',
              marginRight: 14,
            }}>
              <User size={22} color="#FFFFFF" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#FFFFFF' }}>
                {clientName ?? 'Client'}
              </Text>
              <Text style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginTop: 3 }}>
                Ordonnance prête à envoyer
              </Text>
            </View>
            <View style={{
              paddingHorizontal: 10, paddingVertical: 6,
              backgroundColor: theme.colors.successLight,
              borderRadius: theme.radius.pill,
            }}>
              <Text style={{ fontSize: 11, fontWeight: 'bold', color: theme.colors.success }}>✓ Prête</Text>
            </View>
          </MotiView>

          {/* ── Proposition RDV ── */}
          <MotiView
            from={{ opacity: 0, translateY: 8 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 280, delay: 80 }}
            style={{ marginBottom: 24 }}
          >
            {/* Toggle header */}
            <View style={{
              flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
              backgroundColor: theme.colors.surface,
              borderTopLeftRadius: theme.radius.md, borderTopRightRadius: theme.radius.md,
              borderWidth: 1.5, borderColor: theme.colors.borderLight,
              borderBottomWidth: proposeRdv ? 0 : 1.5,
              paddingVertical: 14, paddingHorizontal: 16,
            }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <CalendarClock size={18} color={theme.colors.brunDore} />
                <Text style={{ fontSize: 15, fontWeight: 'bold', color: theme.colors.ebene, marginLeft: 10 }}>
                  Proposer un prochain RDV
                </Text>
              </View>
              <Switch
                value={proposeRdv}
                onValueChange={v => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); setProposeRdv(v); }}
                trackColor={{ false: theme.colors.creme, true: theme.colors.success }}
                thumbColor="#FFFFFF"
              />
            </View>

            {proposeRdv && (
              <View style={{
                backgroundColor: theme.colors.backgroundWarm,
                borderWidth: 1.5, borderColor: theme.colors.borderLight, borderTopWidth: 0,
                borderBottomLeftRadius: theme.radius.md, borderBottomRightRadius: theme.radius.md,
                padding: 16,
              }}>
                {/* Service */}
                <Text style={{ fontSize: 12, color: theme.colors.textTertiary, fontWeight: 'bold', letterSpacing: 0.5, marginBottom: 8 }}>
                  SERVICE
                </Text>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
                  {['Entretien racines', 'Soin détox', 'Départ de locks', 'Coloration'].map(s => (
                    <TouchableOpacity
                      key={s}
                      onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); setSelectedService(s); }}
                      style={{
                        paddingHorizontal: 14, paddingVertical: 8,
                        borderRadius: theme.radius.pill,
                        backgroundColor: selectedService === s ? theme.colors.ebene : theme.colors.surface,
                        borderWidth: 1.5,
                        borderColor: selectedService === s ? theme.colors.ebene : theme.colors.borderLight,
                      }}
                    >
                      <Text style={{
                        fontSize: 13, fontWeight: '600',
                        color: selectedService === s ? '#FFFFFF' : theme.colors.textSecondary,
                      }}>
                        {s}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>

                {/* Jours */}
                <Text style={{ fontSize: 12, color: theme.colors.textTertiary, fontWeight: 'bold', letterSpacing: 0.5, marginBottom: 8 }}>
                  DATE
                </Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 16 }}>
                  <View style={{ flexDirection: 'row', gap: 10 }}>
                    {DISPONIBILITES.map(d => (
                      <TouchableOpacity
                        key={d.id}
                        onPress={() => {
                          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                          setSelectedDay(d.id);
                          setSelectedSlot(d.slots[0]);
                        }}
                        style={{
                          alignItems: 'center',
                          paddingVertical: 12, paddingHorizontal: 14,
                          borderRadius: theme.radius.md,
                          backgroundColor: selectedDay === d.id ? theme.colors.ebene : theme.colors.surface,
                          borderWidth: 1.5,
                          borderColor: selectedDay === d.id ? theme.colors.ebene : theme.colors.borderLight,
                          minWidth: 90,
                        }}
                      >
                        <Calendar size={14} color={selectedDay === d.id ? '#FFFFFF' : theme.colors.textTertiary} />
                        <Text style={{
                          fontSize: 13, fontWeight: 'bold', marginTop: 6,
                          color: selectedDay === d.id ? '#FFFFFF' : theme.colors.ebene,
                        }}>
                          {d.label.split(' ')[0]}
                        </Text>
                        <Text style={{
                          fontSize: 12,
                          color: selectedDay === d.id ? 'rgba(255,255,255,0.7)' : theme.colors.textTertiary,
                        }}>
                          {d.label.split(' ').slice(1).join(' ')}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </ScrollView>

                {/* Créneaux */}
                <Text style={{ fontSize: 12, color: theme.colors.textTertiary, fontWeight: 'bold', letterSpacing: 0.5, marginBottom: 8 }}>
                  HEURE
                </Text>
                <View style={{ flexDirection: 'row', gap: 10 }}>
                  {availableSlots.map(slot => (
                    <TouchableOpacity
                      key={slot}
                      onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); setSelectedSlot(slot); }}
                      style={{
                        flexDirection: 'row', alignItems: 'center',
                        paddingHorizontal: 14, paddingVertical: 10,
                        borderRadius: theme.radius.pill,
                        backgroundColor: selectedSlot === slot ? theme.colors.success : theme.colors.surface,
                        borderWidth: 1.5,
                        borderColor: selectedSlot === slot ? theme.colors.success : theme.colors.borderLight,
                      }}
                    >
                      <Clock size={13} color={selectedSlot === slot ? '#FFFFFF' : theme.colors.textTertiary} />
                      <Text style={{
                        fontSize: 14, fontWeight: 'bold', marginLeft: 6,
                        color: selectedSlot === slot ? '#FFFFFF' : theme.colors.ebene,
                      }}>
                        {slot}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}
          </MotiView>

          {/* ── Rappel automatique ── */}
          <MotiView
            from={{ opacity: 0, translateY: 8 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 280, delay: 160 }}
            style={{ marginBottom: 24 }}
          >
            <View style={{
              backgroundColor: theme.colors.surface,
              borderRadius: theme.radius.md,
              borderWidth: 1.5, borderColor: theme.colors.borderLight,
              overflow: 'hidden',
            }}>
              <View style={{
                flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
                paddingVertical: 14, paddingHorizontal: 16,
                borderBottomWidth: rappelActive ? 1 : 0,
                borderBottomColor: theme.colors.borderLight,
              }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Bell size={18} color={theme.colors.warning} />
                  <Text style={{ fontSize: 15, fontWeight: 'bold', color: theme.colors.ebene, marginLeft: 10 }}>
                    Envoyer un rappel
                  </Text>
                </View>
                <Switch
                  value={rappelActive}
                  onValueChange={v => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); setRappelActive(v); }}
                  trackColor={{ false: theme.colors.creme, true: theme.colors.warning }}
                  thumbColor="#FFFFFF"
                />
              </View>
              {rappelActive && (
                <View style={{
                  flexDirection: 'row', alignItems: 'center',
                  paddingVertical: 14, paddingHorizontal: 16,
                  backgroundColor: theme.colors.backgroundWarm,
                }}>
                  <Text style={{ fontSize: 14, color: theme.colors.textSecondary }}>Rappel dans</Text>
                  <TextInput
                    keyboardType="numeric"
                    value={rappelJours}
                    onChangeText={setRappelJours}
                    style={{
                      width: 48, textAlign: 'center',
                      fontSize: 16, fontWeight: 'bold', color: theme.colors.ebene,
                      backgroundColor: theme.colors.surface,
                      borderRadius: theme.radius.sm,
                      borderWidth: 1, borderColor: theme.colors.borderMedium,
                      paddingVertical: 6, marginHorizontal: 10,
                    }}
                  />
                  <Text style={{ fontSize: 14, color: theme.colors.textSecondary }}>jours</Text>
                </View>
              )}
            </View>
          </MotiView>

          {/* ── Message personnel optionnel ── */}
          <MotiView
            from={{ opacity: 0, translateY: 8 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 280, delay: 240 }}
            style={{ marginBottom: 8 }}
          >
            <Text style={{ fontSize: 13, fontWeight: 'bold', color: theme.colors.textTertiary, letterSpacing: 0.5, marginBottom: 10 }}>
              NOTE FINALE (OPTIONNEL)
            </Text>
            <View style={{
              backgroundColor: theme.colors.surface,
              borderRadius: theme.radius.md,
              borderWidth: 1.5, borderColor: theme.colors.borderLight,
              padding: 16,
            }}>
              <TextInput
                placeholder="Un dernier mot pour votre cliente…"
                placeholderTextColor={theme.colors.textDisabled}
                value={messagePersonnel}
                onChangeText={setMessagePersonnel}
                multiline
                style={{
                  fontSize: 14, color: theme.colors.textSecondary,
                  lineHeight: 22, minHeight: 60,
                }}
              />
            </View>
          </MotiView>

        </ScrollView>

        {/* ── CTA envoi ── */}
        <View style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          paddingBottom: insets.bottom + 16,
          paddingTop: 16, paddingHorizontal: 20,
          backgroundColor: theme.colors.surface,
          borderTopWidth: 1, borderTopColor: theme.colors.borderLight,
        }}>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={handleSend}
            style={{
              backgroundColor: theme.colors.success,
              borderRadius: theme.radius.pill,
              paddingVertical: 16,
              flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
            }}
          >
            <Send size={18} color="#FFFFFF" />
            <Text style={{ color: '#FFFFFF', fontSize: 16, fontWeight: 'bold', marginLeft: 10 }}>
              Envoyer l'ordonnance
            </Text>
          </TouchableOpacity>
        </View>

      </View>
    </KeyboardAvoidingView>
  );
}
