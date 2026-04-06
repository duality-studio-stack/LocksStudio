import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, Modal } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Clock, Check, X, Phone, MessageCircle, MapPin, Euro, User, ShieldCheck } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { MotiView } from 'moti';
import * as Haptics from 'expo-haptics';

import { theme } from '@/constants/theme';

const DAYS = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
const DATES = [26, 27, 28, 29, 30, 31, 1];

interface Slot {
  id: string;
  time: string;
  client: string | null;
  avatar: string | null;
  service: string | null;
  duration: string | null;
  status: 'confirmed' | 'pending' | 'free';
  price: string | null;
  phone: string | null;
  notes: string | null;
  location: string | null;
}

const SLOTS: Slot[] = [
  {
    id: '1', time: '09:00', client: 'Marie Laurent', service: 'Départ de locks classique',
    duration: '4h', status: 'confirmed', price: '180€',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
    phone: '+33 6 98 76 54 32', notes: 'Premier départ, cheveux type 4B, souhaite des locks moyennes.',
    location: 'Au salon',
  },
  {
    id: '2', time: '14:00', client: null, service: null, duration: null, status: 'free',
    price: null, avatar: null, phone: null, notes: null, location: null,
  },
  {
    id: '3', time: '15:00', client: 'Jasmina Duality', service: 'Entretien racines',
    duration: '2h', status: 'confirmed', price: '60€',
    avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&h=100&fit=crop&crop=face',
    phone: '+33 6 12 34 56 78', notes: 'Entretien mensuel habituel, retightening crochet.',
    location: 'Au salon',
  },
  {
    id: '4', time: '17:30', client: 'Karim Benali', service: 'Soin détox complet',
    duration: '1h30', status: 'pending', price: '55€',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    phone: '+33 6 11 22 33 44', notes: 'Première visite. Locks freeform, accumulation de résidus.',
    location: 'À domicile — 15 rue de la Paix, Lyon 3e',
  },
];

export default function AgendaScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [selectedDay, setSelectedDay] = useState(3);
  const [selectedSlot, setSelectedSlot] = useState<Slot | null>(null);

  const openSlotDetail = (slot: Slot) => {
    if (slot.client) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      setSelectedSlot(slot);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.backgroundWarm }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 120, paddingTop: insets.top + 16 }}
      >
        {/* Header */}
        <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
          <Text style={{ fontFamily: theme.typography.fontAccent, fontSize: 28, color: theme.colors.ebene }}>
            Agenda
          </Text>
          <Text style={{ fontSize: 14, color: theme.colors.textTertiary, marginTop: 4 }}>
            Mars 2026
          </Text>
        </View>

        {/* Week strip */}
        <View style={{
          marginHorizontal: 20, marginBottom: 24,
          flexDirection: 'row', justifyContent: 'space-between',
        }}>
          {DAYS.map((day, i) => {
            const isSelected = i === selectedDay;
            const hasEvent = [0, 3, 5].includes(i);
            return (
              <TouchableOpacity
                key={i}
                onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); setSelectedDay(i); }}
                style={{
                  alignItems: 'center', paddingVertical: 10, paddingHorizontal: 8,
                  borderRadius: theme.radius.md,
                  backgroundColor: isSelected ? theme.colors.success : 'transparent',
                }}
              >
                <Text style={{ fontSize: 11, fontWeight: '600', color: isSelected ? 'rgba(255,255,255,0.7)' : theme.colors.textTertiary }}>
                  {day}
                </Text>
                <Text style={{ fontSize: 18, fontWeight: 'bold', color: isSelected ? '#FFFFFF' : theme.colors.ebene, marginTop: 4 }}>
                  {DATES[i]}
                </Text>
                {hasEvent && (
                  <View style={{
                    width: 5, height: 5, borderRadius: 2.5,
                    backgroundColor: isSelected ? '#FFFFFF' : theme.colors.brunDore,
                    marginTop: 4,
                  }} />
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Time Slots */}
        <View style={{ paddingHorizontal: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 14 }}>
            <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: theme.colors.success, marginRight: 8 }} />
            <Text style={{ fontSize: 13, fontWeight: 'bold', color: theme.colors.success, letterSpacing: 0.5 }}>
              CRÉNEAUX DU JOUR
            </Text>
            <Text style={{ fontSize: 12, color: theme.colors.textTertiary, marginLeft: 8 }}>
              ({SLOTS.filter(s => s.client).length} RDV)
            </Text>
          </View>

          {SLOTS.map((slot, i) => (
            <MotiView
              key={slot.id}
              from={{ opacity: 0, translateX: -10 }}
              animate={{ opacity: 1, translateX: 0 }}
              transition={{ type: 'timing', duration: 300, delay: i * 80 }}
            >
              <TouchableOpacity
                activeOpacity={slot.client ? 0.85 : 1}
                onPress={() => openSlotDetail(slot)}
                style={{
                  flexDirection: 'row',
                  backgroundColor: theme.colors.surface,
                  borderRadius: theme.radius.md,
                  borderWidth: 1.5, borderColor: theme.colors.borderLight,
                  borderLeftWidth: 4,
                  borderLeftColor: slot.status === 'confirmed' ? theme.colors.success :
                    slot.status === 'free' ? theme.colors.borderLight : theme.colors.warning,
                  overflow: 'hidden', marginBottom: 10,
                  padding: 14, alignItems: 'center',
                }}
              >
                {/* Time */}
                <View style={{ width: 55, marginRight: 14 }}>
                  <Text style={{ fontSize: 16, fontWeight: 'bold', color: theme.colors.ebene }}>{slot.time}</Text>
                  {slot.duration && (
                    <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
                      <Clock size={10} color={theme.colors.textTertiary} />
                      <Text style={{ fontSize: 11, color: theme.colors.textTertiary, marginLeft: 3 }}>{slot.duration}</Text>
                    </View>
                  )}
                </View>

                {/* Avatar */}
                {slot.avatar ? (
                  <Image
                    source={{ uri: slot.avatar }}
                    style={{ width: 36, height: 36, borderRadius: 18, marginRight: 12, backgroundColor: theme.colors.creme }}
                  />
                ) : null}

                {/* Content */}
                <View style={{ flex: 1 }}>
                  {slot.client ? (
                    <>
                      <Text style={{ fontSize: 14, fontWeight: '600', color: theme.colors.ebene }}>{slot.client}</Text>
                      <Text style={{ fontSize: 12, color: theme.colors.textTertiary, marginTop: 2 }}>{slot.service}</Text>
                    </>
                  ) : (
                    <Text style={{ fontSize: 14, color: theme.colors.textDisabled, fontStyle: 'italic' }}>Créneau libre</Text>
                  )}
                </View>

                {/* Price & Actions */}
                {slot.price && (
                  <Text style={{ fontSize: 14, fontWeight: 'bold', color: theme.colors.brunDore, marginRight: 8 }}>{slot.price}</Text>
                )}
                {slot.status === 'pending' && (
                  <View style={{ flexDirection: 'row', gap: 6 }}>
                    <TouchableOpacity onPress={() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)} style={{
                      width: 30, height: 30, borderRadius: 15,
                      backgroundColor: theme.colors.successLight,
                      alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Check size={14} color={theme.colors.success} strokeWidth={3} />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error)} style={{
                      width: 30, height: 30, borderRadius: 15,
                      backgroundColor: theme.colors.errorLight,
                      alignItems: 'center', justifyContent: 'center',
                    }}>
                      <X size={14} color={theme.colors.error} strokeWidth={3} />
                    </TouchableOpacity>
                  </View>
                )}
              </TouchableOpacity>
            </MotiView>
          ))}
        </View>

      </ScrollView>

      {/* ═══ DETAIL MODAL ═══ */}
      <Modal
        visible={!!selectedSlot}
        transparent
        animationType="slide"
        onRequestClose={() => setSelectedSlot(null)}
      >
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' }}>
          <View style={{
            backgroundColor: theme.colors.backgroundWarm,
            borderTopLeftRadius: 20, borderTopRightRadius: 20,
            paddingBottom: insets.bottom > 0 ? insets.bottom + 12 : 28,
            maxHeight: '75%',
          }}>
            {/* Handle */}
            <View style={{ alignItems: 'center', paddingVertical: 12 }}>
              <View style={{ width: 40, height: 4, borderRadius: 2, backgroundColor: theme.colors.borderMedium }} />
            </View>

            {selectedSlot && (
              <ScrollView style={{ paddingHorizontal: 24 }}>
                {/* Client header */}
                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 20 }}>
                  {selectedSlot.avatar && (
                    <Image source={{ uri: selectedSlot.avatar }} style={{ width: 56, height: 56, borderRadius: 28, marginRight: 16, backgroundColor: theme.colors.creme }} />
                  )}
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontFamily: theme.typography.fontDisplay, fontSize: 20, color: theme.colors.ebene }}>
                      {selectedSlot.client}
                    </Text>
                    <View style={{
                      flexDirection: 'row', alignItems: 'center', marginTop: 4,
                      backgroundColor: selectedSlot.status === 'confirmed' ? theme.colors.successLight : theme.colors.warningLight,
                      paddingHorizontal: 8, paddingVertical: 3,
                      borderRadius: theme.radius.pill, alignSelf: 'flex-start',
                    }}>
                      <View style={{
                        width: 6, height: 6, borderRadius: 3,
                        backgroundColor: selectedSlot.status === 'confirmed' ? theme.colors.success : theme.colors.warning,
                        marginRight: 5,
                      }} />
                      <Text style={{
                        fontSize: 11, fontWeight: 'bold',
                        color: selectedSlot.status === 'confirmed' ? theme.colors.success : theme.colors.warning,
                      }}>
                        {selectedSlot.status === 'confirmed' ? 'Confirmé' : 'En attente'}
                      </Text>
                    </View>
                  </View>
                </View>

                {/* Detail rows */}
                <View style={{
                  backgroundColor: theme.colors.surface,
                  borderRadius: theme.radius.md,
                  borderWidth: 1.5, borderColor: theme.colors.borderLight,
                  overflow: 'hidden', marginBottom: 16,
                }}>
                  {[
                    { icon: Clock, label: 'Horaire', value: `${selectedSlot.time} — ${selectedSlot.duration}` },
                    { icon: User, label: 'Prestation', value: selectedSlot.service },
                    { icon: Euro, label: 'Tarif', value: selectedSlot.price },
                    { icon: MapPin, label: 'Lieu', value: selectedSlot.location },
                  ].map((row, i) => (
                    <View key={i} style={{
                      flexDirection: 'row', alignItems: 'center',
                      paddingVertical: 14, paddingHorizontal: 16,
                      borderBottomWidth: i < 3 ? 1 : 0, borderBottomColor: theme.colors.borderLight,
                    }}>
                      <View style={{
                        width: 34, height: 34, borderRadius: 8,
                        backgroundColor: theme.colors.ivoire,
                        alignItems: 'center', justifyContent: 'center',
                      }}>
                        <row.icon size={16} color={theme.colors.brunDore} />
                      </View>
                      <View style={{ flex: 1, marginLeft: 12 }}>
                        <Text style={{ fontSize: 11, color: theme.colors.textTertiary }}>{row.label}</Text>
                        <Text style={{ fontSize: 14, fontWeight: '600', color: theme.colors.ebene, marginTop: 2 }}>{row.value}</Text>
                      </View>
                    </View>
                  ))}
                </View>

                {/* Notes */}
                {selectedSlot.notes && (
                  <View style={{
                    backgroundColor: theme.colors.surface,
                    borderRadius: theme.radius.md,
                    borderWidth: 1, borderColor: theme.colors.borderLight,
                    padding: 16, marginBottom: 20,
                  }}>
                    <Text style={{ fontSize: 12, fontWeight: 'bold', color: theme.colors.success, letterSpacing: 0.3, marginBottom: 8 }}>
                      NOTES
                    </Text>
                    <Text style={{ fontSize: 14, color: theme.colors.textSecondary, lineHeight: 21 }}>
                      {selectedSlot.notes}
                    </Text>
                  </View>
                )}

                {/* Action buttons */}
                <View style={{ flexDirection: 'row', gap: 10, marginBottom: 12 }}>
                  <TouchableOpacity
                    onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
                    style={{
                      flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
                      paddingVertical: 14, backgroundColor: theme.colors.ivoire,
                      borderRadius: theme.radius.pill,
                    }}
                  >
                    <MessageCircle size={16} color={theme.colors.brunDore} />
                    <Text style={{ fontSize: 14, fontWeight: '600', color: theme.colors.brunDore, marginLeft: 8 }}>Message</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
                    style={{
                      flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
                      paddingVertical: 14, backgroundColor: theme.colors.successLight,
                      borderRadius: theme.radius.pill,
                    }}
                  >
                    <Phone size={16} color={theme.colors.success} />
                    <Text style={{ fontSize: 14, fontWeight: '600', color: theme.colors.success, marginLeft: 8 }}>Appeler</Text>
                  </TouchableOpacity>
                </View>

                {/* Terminer la prestation */}
                {selectedSlot.status === 'confirmed' && (
                  <TouchableOpacity
                    onPress={() => {
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                      setSelectedSlot(null);
                      router.push({
                        pathname: '/pro-saisie-code',
                        params: {
                          slotId: selectedSlot.id,
                          clientName: selectedSlot.client ?? '',
                          service: selectedSlot.service ?? '',
                          prix: selectedSlot.price ?? '',
                        },
                      });
                    }}
                    style={{
                      flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
                      paddingVertical: 16, marginBottom: 12,
                      backgroundColor: theme.colors.ebene,
                      borderRadius: theme.radius.pill,
                    }}
                  >
                    <ShieldCheck size={18} color="#FFFFFF" />
                    <Text style={{ fontSize: 15, fontWeight: 'bold', color: '#FFFFFF', marginLeft: 10 }}>
                      Terminer la prestation
                    </Text>
                  </TouchableOpacity>
                )}

                {/* Close */}
                <TouchableOpacity
                  onPress={() => setSelectedSlot(null)}
                  style={{
                    paddingVertical: 14, alignItems: 'center',
                    borderRadius: theme.radius.pill,
                    borderWidth: 1.5, borderColor: theme.colors.borderLight,
                    marginBottom: 8,
                  }}
                >
                  <Text style={{ fontSize: 15, fontWeight: '600', color: theme.colors.textSecondary }}>Fermer</Text>
                </TouchableOpacity>
              </ScrollView>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}
