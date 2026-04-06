import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Calendar, Clock, MapPin, CheckCircle, XCircle, ChevronRight, AlertCircle } from 'lucide-react-native';
import { MotiView } from 'moti';
import * as Haptics from 'expo-haptics';

import { theme } from '@/constants/theme';

const UPCOMING = [
  {
    id: '1', proName: 'Malik Johnson', service: 'Entretien racines',
    date: 'Sam. 17 Mai', time: '15:00', location: 'Lyon 3e',
    status: 'confirmed' as const, price: '60€',
  },
  {
    id: '2', proName: 'Chris Stylez', service: 'Soin détox complet',
    date: 'Ven. 23 Mai', time: '10:00', location: 'Marseille 2e',
    status: 'pending' as const, price: '45€',
  },
];

const PAST = [
  {
    id: '3', proName: 'Awa Diallo', service: 'Départ de locks classique',
    date: 'Dim. 2 Mars', time: '13:30', location: 'Paris 11e',
    status: 'done' as const, price: '120€',
  },
  {
    id: '4', proName: 'Malik Johnson', service: 'Entretien racines',
    date: 'Lun. 10 Fév', time: '11:00', location: 'Lyon 3e',
    status: 'done' as const, price: '60€',
  },
  {
    id: '5', proName: 'Awa Diallo', service: 'Entretien racines',
    date: 'Jeu. 12 Jan', time: '16:30', location: 'Paris 11e',
    status: 'cancelled' as const, price: '60€',
  },
];

const STATUS_CONFIG = {
  confirmed: { label: 'Confirmé', color: theme.colors.success, bg: theme.colors.successLight, icon: CheckCircle },
  pending: { label: 'En attente', color: theme.colors.warning, bg: theme.colors.warningLight, icon: AlertCircle },
  done: { label: 'Terminé', color: theme.colors.textTertiary, bg: theme.colors.ivoire, icon: CheckCircle },
  cancelled: { label: 'Annulé', color: theme.colors.error, bg: theme.colors.errorLight, icon: XCircle },
};

interface RDV {
  id: string;
  proName: string;
  service: string;
  date: string;
  time: string;
  location: string;
  status: 'confirmed' | 'pending' | 'done' | 'cancelled';
  price: string;
}

function RDVCard({ rdv, index, onPress }: { rdv: RDV; index: number; onPress: () => void }) {
  const statusCfg = STATUS_CONFIG[rdv.status];
  const StatusIcon = statusCfg.icon;

  return (
    <MotiView
      from={{ opacity: 0, translateY: 10 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: 'timing', duration: 300, delay: index * 80 }}
    >
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={onPress}
        style={{
          backgroundColor: theme.colors.surface,
          borderRadius: theme.radius.md,
          borderWidth: 1.5, borderColor: theme.colors.borderLight,
          borderLeftWidth: 4, borderLeftColor: statusCfg.color,
          overflow: 'hidden', marginBottom: 12,
        }}
      >
        {/* Top: Pro name + Status */}
        <View style={{
          flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
          paddingHorizontal: 16, paddingTop: 16, paddingBottom: 10,
        }}>
          <Text style={{ fontFamily: theme.typography.fontDisplay, fontSize: 17, color: theme.colors.ebene, flex: 1 }}>
            {rdv.proName}
          </Text>
          <View style={{
            flexDirection: 'row', alignItems: 'center',
            backgroundColor: statusCfg.bg,
            paddingHorizontal: 10, paddingVertical: 4,
            borderRadius: theme.radius.pill,
          }}>
            <StatusIcon size={12} color={statusCfg.color} />
            <Text style={{ fontSize: 11, fontWeight: 'bold', color: statusCfg.color, marginLeft: 4 }}>
              {statusCfg.label}
            </Text>
          </View>
        </View>

        {/* Service name */}
        <View style={{ paddingHorizontal: 16, paddingBottom: 12 }}>
          <Text style={{ fontSize: 14, color: theme.colors.textSecondary }}>{rdv.service}</Text>
        </View>

        {/* Bottom bar */}
        <View style={{
          flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
          paddingHorizontal: 16, paddingVertical: 12,
          backgroundColor: theme.colors.ivoire,
          borderTopWidth: 1, borderTopColor: theme.colors.borderLight,
        }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Calendar size={13} color={theme.colors.textTertiary} />
            <Text style={{ fontSize: 13, fontWeight: '600', color: theme.colors.textSecondary, marginLeft: 5 }}>
              {rdv.date}
            </Text>
            <Text style={{ fontSize: 13, color: theme.colors.textTertiary, marginLeft: 2 }}> à {rdv.time}</Text>
          </View>
          <Text style={{ fontSize: 15, fontWeight: 'bold', color: theme.colors.brunDore }}>{rdv.price}</Text>
        </View>
      </TouchableOpacity>
    </MotiView>
  );
}

export default function AppointmentsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');

  const data = activeTab === 'upcoming' ? UPCOMING : PAST;

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.backgroundWarm }}>
      <ScrollView 
        style={{ flex: 1 }} 
        contentContainerStyle={{ paddingBottom: 160, paddingTop: insets.top + 16 }}
      >
        {/* Header */}
        <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
          <Text style={{ fontFamily: theme.typography.fontAccent, fontSize: 28, color: theme.colors.ebene }}>
            Mes RDV
          </Text>
        </View>

        {/* ═══ TAB SWITCHER ═══ */}
        <View style={{
          marginHorizontal: 20, marginBottom: 24,
          backgroundColor: theme.colors.ivoire,
          borderRadius: theme.radius.md,
          padding: 4,
          flexDirection: 'row',
          borderWidth: 1, borderColor: theme.colors.borderLight,
        }}>
          {(['upcoming', 'past'] as const).map((tab) => {
            const isActive = activeTab === tab;
            const count = tab === 'upcoming' ? UPCOMING.length : PAST.length;
            return (
              <TouchableOpacity
                key={tab}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  setActiveTab(tab);
                }}
                style={{
                  flex: 1,
                  paddingVertical: 10,
                  borderRadius: theme.radius.sm,
                  backgroundColor: isActive ? theme.colors.success : 'transparent',
                  alignItems: 'center',
                  flexDirection: 'row', justifyContent: 'center',
                }}
              >
                <Text style={{
                  fontSize: 14, fontWeight: 'bold',
                  color: isActive ? '#FFFFFF' : theme.colors.textTertiary,
                }}>
                  {tab === 'upcoming' ? 'À venir' : 'Passés'}
                </Text>
                <View style={{
                  marginLeft: 6, minWidth: 20, height: 18, borderRadius: 9,
                  paddingHorizontal: 5,
                  backgroundColor: isActive ? 'rgba(255,255,255,0.25)' : theme.colors.borderLight,
                  alignItems: 'center', justifyContent: 'center',
                }}>
                  <Text style={{
                    fontSize: 11, fontWeight: 'bold',
                    color: isActive ? '#FFFFFF' : theme.colors.textTertiary,
                  }}>
                    {count}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* ═══ SECTION HEADER ═══ */}
        <View style={{
          marginHorizontal: 20, marginBottom: 14,
          flexDirection: 'row', alignItems: 'center',
        }}>
          <View style={{
            width: 8, height: 8, borderRadius: 4,
            backgroundColor: activeTab === 'upcoming' ? theme.colors.success : theme.colors.textTertiary,
            marginRight: 8,
          }} />
          <Text style={{
            fontSize: 13, fontWeight: 'bold', letterSpacing: 0.5,
            color: activeTab === 'upcoming' ? theme.colors.success : theme.colors.textTertiary,
          }}>
            {activeTab === 'upcoming' ? 'PROCHAINS RENDEZ-VOUS' : 'RENDEZ-VOUS PASSÉS'}
          </Text>
        </View>

        {/* ═══ RDV LIST ═══ */}
        <View style={{ paddingHorizontal: 20 }}>
          {data.map((rdv, index) => (
            <RDVCard
              key={rdv.id}
              rdv={rdv}
              index={index}
              onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); router.push(`/appointment/${rdv.id}`); }}
            />
          ))}
        </View>

        {data.length === 0 && (
          <View style={{ alignItems: 'center', marginTop: 60 }}>
            <Calendar size={48} color={theme.colors.textDisabled} />
            <Text style={{ fontSize: 16, color: theme.colors.textTertiary, marginTop: 16 }}>
              Aucun rendez-vous
            </Text>
          </View>
        )}

      </ScrollView>

      {/* ═══ FLOATING STATS BAR ═══ */}
      <View style={{
        position: 'absolute',
        bottom: 90, left: 20, right: 20,
        backgroundColor: theme.colors.surface,
        borderRadius: theme.radius.md,
        paddingVertical: 10, paddingHorizontal: 16,
        flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center',
        borderWidth: 1, borderColor: theme.colors.borderLight,
        shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06, shadowRadius: 8, elevation: 4,
      }}>
        {[
          { label: 'Total', value: '12', color: theme.colors.ebene },
          { label: 'Ce mois', value: '2', color: theme.colors.success },
          { label: 'Annulés', value: '1', color: theme.colors.error },
        ].map((stat, i) => (
          <View key={stat.label} style={{
            alignItems: 'center', flex: 1,
            borderRightWidth: i < 2 ? 1 : 0,
            borderRightColor: theme.colors.borderLight,
          }}>
            <Text style={{ fontSize: 18, fontWeight: '800', color: stat.color, letterSpacing: -0.5 }}>
              {stat.value}
            </Text>
            <Text style={{ fontSize: 10, color: theme.colors.textTertiary, marginTop: 2 }}>
              {stat.label}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}
