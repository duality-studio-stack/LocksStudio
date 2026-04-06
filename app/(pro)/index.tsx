import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, Modal,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  TrendingUp, Calendar, Users, Star, Euro, Eye, Plus,
  Clock, MapPin, ChevronRight, CheckCircle, AlertCircle,
  X, ShieldCheck, ClipboardList,
} from 'lucide-react-native';
import { MotiView } from 'moti';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';

import { theme } from '@/constants/theme';
import { useAuthStore } from '@/store/auth';

const STATS = [
  { label: 'RDV ce mois', value: '24', icon: Calendar, color: theme.colors.success },
  { label: 'Clients actifs', value: '18', icon: Users, color: theme.colors.brunDore },
  { label: 'Note moyenne', value: '4.9', icon: Star, color: '#C49A3C' },
  { label: 'Revenus', value: '2 340€', icon: Euro, color: theme.colors.success },
];

const RECENT_BOOKINGS = [
  {
    id: '1', client: 'Jasmina D.', service: 'Entretien racines',
    date: 'Auj.', time: '15:00', duration: '2h',
    location: 'Au salon', price: '60 €', status: 'confirmed' as const,
  },
  {
    id: '2', client: 'Marie L.', service: 'Départ de locks',
    date: 'Dem.', time: '10:00', duration: '4h',
    location: 'Au salon', price: '180 €', status: 'pending' as const,
  },
  {
    id: '3', client: 'Karim B.', service: 'Soin détox',
    date: 'Ven.', time: '14:30', duration: '1h30',
    location: 'À domicile', price: '55 €', status: 'confirmed' as const,
  },
  {
    id: '4', client: 'Sophie T.', service: 'Coloration',
    date: 'Sam.', time: '11:00', duration: '3h',
    location: 'Au salon', price: '95 €', status: 'pending' as const,
  },
];

type Booking = typeof RECENT_BOOKINGS[0];

export default function ProDashboard() {
  const insets = useSafeAreaInsets();
  const user = useAuthStore(s => s.user);
  const router = useRouter();
  const [selectedRdv, setSelectedRdv] = useState<Booking | null>(null);

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.backgroundWarm }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 120, paddingTop: insets.top + 16 }}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Header ── */}
        <View style={{
          paddingHorizontal: 20, marginBottom: 20,
          flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <View>
            <Text style={{ fontSize: 13, color: theme.colors.textTertiary, marginBottom: 3 }}>
              Bonjour 👋
            </Text>
            <Text style={{ fontFamily: theme.typography.fontAccent, fontSize: 24, color: theme.colors.ebene }}>
              {user?.name ?? 'Pro'}
            </Text>
          </View>
          {/* Btn créer service — compact */}
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); router.push('/create-service'); }}
            style={{
              flexDirection: 'row', alignItems: 'center',
              backgroundColor: theme.colors.success,
              borderRadius: theme.radius.pill,
              paddingVertical: 9, paddingHorizontal: 14,
              gap: 6,
            }}
          >
            <Plus size={15} color="#FFFFFF" strokeWidth={2.5} />
            <Text style={{ color: '#FFFFFF', fontSize: 13, fontWeight: 'bold' }}>
              Nouveau service
            </Text>
          </TouchableOpacity>
        </View>

        {/* ── Stats 2×2 ── */}
        <MotiView
          from={{ opacity: 0, translateY: 10 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 350 }}
        >
          <View style={{
            marginHorizontal: 20, marginBottom: 20,
            flexDirection: 'row', flexWrap: 'wrap', gap: 10,
          }}>
            {STATS.map((stat) => (
              <View key={stat.label} style={{
                width: '48%', flexGrow: 1,
                backgroundColor: theme.colors.surface,
                borderRadius: theme.radius.md,
                padding: 14,
                borderWidth: 1, borderColor: theme.colors.borderLight,
                flexDirection: 'row', alignItems: 'center', gap: 12,
              }}>
                <View style={{
                  width: 40, height: 40, borderRadius: 12,
                  backgroundColor: stat.color + '15',
                  alignItems: 'center', justifyContent: 'center',
                }}>
                  <stat.icon size={18} color={stat.color} />
                </View>
                <View>
                  <Text style={{ fontSize: 20, fontWeight: '800', color: theme.colors.ebene, letterSpacing: -0.5 }}>
                    {stat.value}
                  </Text>
                  <Text style={{ fontSize: 11, color: theme.colors.textTertiary, marginTop: 1 }}>
                    {stat.label}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </MotiView>

        {/* ── Vues du profil ── */}
        <MotiView
          from={{ opacity: 0, translateY: 10 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 350, delay: 80 }}
        >
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); router.push('/pro-profile-views'); }}
          >
          <View style={{
            marginHorizontal: 20, marginBottom: 20,
            backgroundColor: theme.colors.ebene,
            borderRadius: theme.radius.md,
            padding: 18,
            flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
          }}>
            <View>
              <Text style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginBottom: 4 }}>Vues du profil</Text>
              <Text style={{ fontSize: 30, fontWeight: '800', color: '#FFFFFF', letterSpacing: -1 }}>127</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
                <TrendingUp size={13} color={theme.colors.success} />
                <Text style={{ fontSize: 12, fontWeight: 'bold', color: theme.colors.success, marginLeft: 4 }}>
                  +18% cette semaine
                </Text>
              </View>
            </View>
            <View style={{
              width: 48, height: 48, borderRadius: 24,
              backgroundColor: 'rgba(255,255,255,0.08)',
              alignItems: 'center', justifyContent: 'center',
            }}>
              <Eye size={22} color={theme.colors.success} />
            </View>
          </View>
          </TouchableOpacity>
        </MotiView>

        {/* ── Prochains RDV ── */}
        <MotiView
          from={{ opacity: 0, translateY: 10 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 350, delay: 160 }}
        >
          <View style={{ paddingHorizontal: 20 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
              <View style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: theme.colors.success, marginRight: 8 }} />
              <Text style={{ fontSize: 12, fontWeight: 'bold', color: theme.colors.success, letterSpacing: 0.6 }}>
                PROCHAINS RENDEZ-VOUS
              </Text>
            </View>

            <View style={{ gap: 10 }}>
              {RECENT_BOOKINGS.map((b, i) => {
                const isConfirmed = b.status === 'confirmed';
                return (
                  <MotiView
                    key={b.id}
                    from={{ opacity: 0, translateY: 6 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    transition={{ type: 'timing', duration: 280, delay: 160 + i * 60 }}
                  >
                    <TouchableOpacity
                      activeOpacity={0.82}
                      onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); setSelectedRdv(b); }}
                      style={{
                        backgroundColor: theme.colors.surface,
                        borderRadius: theme.radius.md,
                        borderWidth: 1.5,
                        borderColor: theme.colors.borderLight,
                        borderLeftWidth: 4,
                        borderLeftColor: isConfirmed ? theme.colors.success : theme.colors.warning,
                        padding: 14,
                      }}
                    >
                      {/* Ligne 1 : avatar + nom + heure */}
                      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10 }}>
                        <View style={{
                          width: 38, height: 38, borderRadius: 19,
                          backgroundColor: isConfirmed ? theme.colors.successLight : theme.colors.warningLight,
                          alignItems: 'center', justifyContent: 'center', marginRight: 12,
                        }}>
                          <Text style={{ fontSize: 15, fontWeight: 'bold', color: isConfirmed ? theme.colors.success : theme.colors.warning }}>
                            {b.client.charAt(0)}
                          </Text>
                        </View>
                        <View style={{ flex: 1 }}>
                          <Text style={{ fontSize: 15, fontWeight: '700', color: theme.colors.ebene }}>
                            {b.client}
                          </Text>
                          <Text style={{ fontSize: 12, color: theme.colors.textTertiary, marginTop: 1 }}>
                            {b.service}
                          </Text>
                        </View>
                        <View style={{ alignItems: 'flex-end' }}>
                          <Text style={{ fontSize: 15, fontWeight: '800', color: theme.colors.brunDore }}>
                            {b.price}
                          </Text>
                          <View style={{
                            marginTop: 4, paddingHorizontal: 7, paddingVertical: 2,
                            borderRadius: theme.radius.pill,
                            backgroundColor: isConfirmed ? theme.colors.successLight : theme.colors.warningLight,
                          }}>
                            <Text style={{ fontSize: 10, fontWeight: 'bold', color: isConfirmed ? theme.colors.success : theme.colors.warning }}>
                              {isConfirmed ? 'Confirmé' : 'En attente'}
                            </Text>
                          </View>
                        </View>
                      </View>

                      {/* Ligne 2 : date / heure / lieu */}
                      <View style={{
                        flexDirection: 'row', alignItems: 'center', gap: 14,
                        paddingTop: 10,
                        borderTopWidth: 1, borderTopColor: theme.colors.borderLight,
                      }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                          <Calendar size={12} color={theme.colors.textTertiary} />
                          <Text style={{ fontSize: 12, color: theme.colors.textSecondary, fontWeight: '600' }}>
                            {b.date}
                          </Text>
                        </View>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                          <Clock size={12} color={theme.colors.textTertiary} />
                          <Text style={{ fontSize: 12, color: theme.colors.textSecondary, fontWeight: '600' }}>
                            {b.time} · {b.duration}
                          </Text>
                        </View>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5, flex: 1 }}>
                          <MapPin size={12} color={theme.colors.textTertiary} />
                          <Text style={{ fontSize: 12, color: theme.colors.textSecondary, fontWeight: '600' }} numberOfLines={1}>
                            {b.location}
                          </Text>
                        </View>
                        <ChevronRight size={14} color={theme.colors.textDisabled} />
                      </View>
                    </TouchableOpacity>
                  </MotiView>
                );
              })}
            </View>
          </View>
        </MotiView>
      </ScrollView>

      {/* ── Modal détail RDV ── */}
      <Modal visible={!!selectedRdv} transparent animationType="fade">
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'flex-end' }}>
          {selectedRdv && (
            <MotiView
              from={{ translateY: 60, opacity: 0 }}
              animate={{ translateY: 0, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              style={{
                backgroundColor: theme.colors.surface,
                borderTopLeftRadius: 24, borderTopRightRadius: 24,
                paddingBottom: insets.bottom + 24,
              }}
            >
              {/* Handle */}
              <View style={{ alignItems: 'center', paddingTop: 12, marginBottom: 4 }}>
                <View style={{ width: 36, height: 4, borderRadius: 2, backgroundColor: theme.colors.borderMedium }} />
              </View>

              {/* Header modal */}
              <View style={{
                flexDirection: 'row', alignItems: 'center',
                paddingHorizontal: 20, paddingVertical: 16,
                borderBottomWidth: 1, borderBottomColor: theme.colors.borderLight,
              }}>
                <View style={{
                  width: 44, height: 44, borderRadius: 22,
                  backgroundColor: selectedRdv.status === 'confirmed' ? theme.colors.successLight : theme.colors.warningLight,
                  alignItems: 'center', justifyContent: 'center', marginRight: 14,
                }}>
                  <Text style={{ fontSize: 18, fontWeight: 'bold', color: selectedRdv.status === 'confirmed' ? theme.colors.success : theme.colors.warning }}>
                    {selectedRdv.client.charAt(0)}
                  </Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 17, fontWeight: '800', color: theme.colors.ebene }}>{selectedRdv.client}</Text>
                  <Text style={{ fontSize: 13, color: theme.colors.textTertiary, marginTop: 2 }}>{selectedRdv.service}</Text>
                </View>
                <TouchableOpacity
                  onPress={() => setSelectedRdv(null)}
                  style={{
                    width: 34, height: 34, borderRadius: 17,
                    backgroundColor: theme.colors.ivoire,
                    alignItems: 'center', justifyContent: 'center',
                  }}
                >
                  <X size={16} color={theme.colors.textSecondary} />
                </TouchableOpacity>
              </View>

              {/* Détails */}
              <View style={{ paddingHorizontal: 20, paddingTop: 20, gap: 14 }}>
                {[
                  { icon: Calendar, label: 'Date', value: selectedRdv.date },
                  { icon: Clock, label: 'Heure · Durée', value: `${selectedRdv.time} — ${selectedRdv.duration}` },
                  { icon: MapPin, label: 'Lieu', value: selectedRdv.location },
                  { icon: Euro, label: 'Montant', value: selectedRdv.price },
                ].map(({ icon: Icon, label, value }) => (
                  <View key={label} style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
                    <View style={{
                      width: 38, height: 38, borderRadius: 10,
                      backgroundColor: theme.colors.ivoire,
                      alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Icon size={16} color={theme.colors.brunDore} />
                    </View>
                    <View>
                      <Text style={{ fontSize: 11, color: theme.colors.textTertiary }}>{label}</Text>
                      <Text style={{ fontSize: 14, fontWeight: '600', color: theme.colors.ebene, marginTop: 1 }}>{value}</Text>
                    </View>
                  </View>
                ))}
              </View>

              {/* Actions */}
              <View style={{ paddingHorizontal: 20, paddingTop: 24, gap: 10 }}>
                {selectedRdv.status === 'confirmed' && (
                  <TouchableOpacity
                    activeOpacity={0.85}
                    onPress={() => {
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                      setSelectedRdv(null);
                      router.push({
                        pathname: '/pro-saisie-code',
                        params: {
                          slotId: selectedRdv.id,
                          clientName: selectedRdv.client,
                          service: selectedRdv.service,
                          prix: selectedRdv.price,
                        },
                      });
                    }}
                    style={{
                      flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
                      backgroundColor: theme.colors.ebene,
                      borderRadius: theme.radius.pill,
                      paddingVertical: 16, gap: 10,
                    }}
                  >
                    <ShieldCheck size={17} color="#FFFFFF" />
                    <Text style={{ fontSize: 15, fontWeight: 'bold', color: '#FFFFFF' }}>
                      Terminer la prestation
                    </Text>
                  </TouchableOpacity>
                )}
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    setSelectedRdv(null);
                    router.push({
                      pathname: '/locks-ordonnance-create',
                      params: { clientId: selectedRdv.id, clientName: selectedRdv.client },
                    });
                  }}
                  style={{
                    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
                    backgroundColor: theme.colors.ivoire,
                    borderRadius: theme.radius.pill,
                    paddingVertical: 14, gap: 10,
                    borderWidth: 1.5, borderColor: theme.colors.borderMedium,
                  }}
                >
                  <ClipboardList size={16} color={theme.colors.brunDore} />
                  <Text style={{ fontSize: 14, fontWeight: '700', color: theme.colors.brunDore }}>
                    Créer une ordonnance
                  </Text>
                </TouchableOpacity>
              </View>
            </MotiView>
          )}
        </View>
      </Modal>
    </View>
  );
}
