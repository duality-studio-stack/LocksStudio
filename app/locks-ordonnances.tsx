import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft, Droplets, Leaf, Scissors, Clock, ChevronRight, Bell, CheckCircle } from 'lucide-react-native';
import { MotiView } from 'moti';
import * as Haptics from 'expo-haptics';

import { theme } from '@/constants/theme';

// ─── Types ────────────────────────────────────────────────────────────────────

type OrdonnanceStatus = 'nouvelle' | 'lue' | 'rdv_propose' | 'rdv_confirme';

interface OrdonnanceSummary {
  id: string;
  proName: string;
  proAvatar: string;
  date: string;
  service: string;
  previewConseils: string[];
  status: OrdonnanceStatus;
  rdvPropose?: string;
  hasRappel: boolean;
}

// ─── Mock data ────────────────────────────────────────────────────────────────

const ORDONNANCES: OrdonnanceSummary[] = [
  {
    id: '1',
    proName: 'Awa Diallo',
    proAvatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&h=100&fit=crop&crop=face',
    date: 'Il y a 2 jours',
    service: 'Entretien racines',
    previewConseils: ['Huile de coco', 'Spray aloe vera', 'Beurre de karité'],
    status: 'rdv_propose',
    rdvPropose: 'Mer. 4 Juin à 10:00',
    hasRappel: true,
  },
  {
    id: '2',
    proName: 'Malik Johnson',
    proAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    date: 'Il y a 1 semaine',
    service: 'Soin détox complet',
    previewConseils: ['Masque argile blanche', 'Huile jojoba'],
    status: 'rdv_confirme',
    rdvPropose: 'Sam. 7 Juin à 10:30',
    hasRappel: false,
  },
  {
    id: '3',
    proName: 'Chris Stylez',
    proAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
    date: 'Il y a 3 semaines',
    service: 'Départ de locks classique',
    previewConseils: ['Huile de ricin', 'Shampooing clarifiant'],
    status: 'lue',
    hasRappel: true,
  },
  {
    id: '4',
    proName: 'Awa Diallo',
    proAvatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&h=100&fit=crop&crop=face',
    date: 'Il y a 2 mois',
    service: 'Entretien racines',
    previewConseils: ['Huile de coco', 'Sérum renforcateur'],
    status: 'lue',
    hasRappel: false,
  },
];

const STATUS_CONFIG: Record<OrdonnanceStatus, { label: string; color: string; bg: string }> = {
  nouvelle: { label: 'Nouvelle', color: theme.colors.brunDore, bg: theme.colors.ivoire },
  lue: { label: 'Lue', color: theme.colors.textTertiary, bg: theme.colors.creme },
  rdv_propose: { label: 'RDV proposé', color: '#C49A3C', bg: '#FDF5E6' },
  rdv_confirme: { label: 'RDV confirmé', color: theme.colors.success, bg: theme.colors.successLight },
};

const ICONES_CONSEIL = [Droplets, Leaf, Scissors, Clock];

// ─── Card ordonnance ──────────────────────────────────────────────────────────

function OrdonnanceCard({ item, index }: { item: OrdonnanceSummary; index: number }) {
  const router = useRouter();
  const status = STATUS_CONFIG[item.status];
  const isNouvelle = item.status === 'nouvelle';
  const isRdvPropose = item.status === 'rdv_propose';

  return (
    <MotiView
      from={{ opacity: 0, translateY: 10 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: 'timing', duration: 300, delay: index * 70 }}
    >
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          router.push({ pathname: '/locks-ordonnance-detail', params: { id: item.id } });
        }}
        style={{
          backgroundColor: theme.colors.surface,
          borderRadius: theme.radius.md,
          borderWidth: isNouvelle ? 2 : 1.5,
          borderColor: isNouvelle ? theme.colors.brunDore : theme.colors.borderLight,
          marginBottom: 14,
          overflow: 'hidden',
        }}
      >
        {/* ── Top ── */}
        <View style={{
          flexDirection: 'row', alignItems: 'center',
          paddingHorizontal: 16, paddingTop: 16, paddingBottom: 12,
        }}>
          <Image
            source={{ uri: item.proAvatar }}
            style={{
              width: 44, height: 44, borderRadius: 22,
              borderWidth: 2, borderColor: theme.colors.successLight,
            }}
          />
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={{ fontSize: 15, fontWeight: 'bold', color: theme.colors.ebene }}>
              {item.proName}
            </Text>
            <Text style={{ fontSize: 12, color: theme.colors.textTertiary, marginTop: 2 }}>
              {item.service} · {item.date}
            </Text>
          </View>
          <View style={{
            paddingHorizontal: 10, paddingVertical: 5,
            borderRadius: theme.radius.pill,
            backgroundColor: status.bg,
          }}>
            <Text style={{ fontSize: 11, fontWeight: 'bold', color: status.color }}>
              {status.label}
            </Text>
          </View>
        </View>

        {/* ── Conseils preview ── */}
        <View style={{
          flexDirection: 'row', flexWrap: 'wrap', gap: 6,
          paddingHorizontal: 16, paddingBottom: 14,
        }}>
          {item.previewConseils.map((c, i) => {
            const Icon = ICONES_CONSEIL[i % ICONES_CONSEIL.length];
            return (
              <View key={i} style={{
                flexDirection: 'row', alignItems: 'center',
                paddingHorizontal: 10, paddingVertical: 5,
                borderRadius: theme.radius.pill,
                backgroundColor: theme.colors.backgroundWarm,
                borderWidth: 1, borderColor: theme.colors.borderLight,
              }}>
                <Icon size={11} color={theme.colors.brunDore} />
                <Text style={{ fontSize: 11, color: theme.colors.textSecondary, marginLeft: 5 }}>{c}</Text>
              </View>
            );
          })}
        </View>

        {/* ── RDV proposé ── */}
        {item.rdvPropose && (
          <View style={{
            flexDirection: 'row', alignItems: 'center',
            paddingHorizontal: 16, paddingVertical: 12,
            backgroundColor: isRdvPropose ? '#FDF5E6' : theme.colors.successLight,
            borderTopWidth: 1, borderTopColor: theme.colors.borderLight,
          }}>
            <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}>
              {isRdvPropose ? (
                <Bell size={14} color="#C49A3C" />
              ) : (
                <CheckCircle size={14} color={theme.colors.success} />
              )}
              <Text style={{
                fontSize: 13, fontWeight: '600', marginLeft: 8,
                color: isRdvPropose ? '#C49A3C' : theme.colors.success,
              }}>
                {isRdvPropose ? `RDV proposé : ${item.rdvPropose}` : `RDV confirmé : ${item.rdvPropose}`}
              </Text>
            </View>
            <ChevronRight size={16} color={isRdvPropose ? '#C49A3C' : theme.colors.success} />
          </View>
        )}

        {/* ── Rappel actif ── */}
        {item.hasRappel && !item.rdvPropose && (
          <View style={{
            flexDirection: 'row', alignItems: 'center',
            paddingHorizontal: 16, paddingVertical: 10,
            backgroundColor: theme.colors.backgroundWarm,
            borderTopWidth: 1, borderTopColor: theme.colors.borderLight,
          }}>
            <Bell size={12} color={theme.colors.textTertiary} />
            <Text style={{ fontSize: 11, color: theme.colors.textTertiary, marginLeft: 6 }}>
              Rappel de rappel actif
            </Text>
          </View>
        )}
      </TouchableOpacity>
    </MotiView>
  );
}

// ─── Écran principal ──────────────────────────────────────────────────────────

export default function LocksOrdonnancesScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState<'toutes' | 'action'>('toutes');

  const filtered = activeFilter === 'action'
    ? ORDONNANCES.filter(o => o.status === 'nouvelle' || o.status === 'rdv_propose')
    : ORDONNANCES;

  const countAction = ORDONNANCES.filter(o => o.status === 'nouvelle' || o.status === 'rdv_propose').length;

  return (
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
          <Text style={{ fontFamily: theme.typography.fontAccent, fontSize: 22, color: theme.colors.ebene }}>
            Mes Ordonnances
          </Text>
          <Text style={{ fontSize: 12, color: theme.colors.textTertiary, marginTop: 2 }}>
            Conseils & recommandations de vos pros
          </Text>
        </View>
        {countAction > 0 && (
          <View style={{
            width: 26, height: 26, borderRadius: 13,
            backgroundColor: theme.colors.brunDore,
            alignItems: 'center', justifyContent: 'center',
          }}>
            <Text style={{ fontSize: 12, fontWeight: 'bold', color: '#FFFFFF' }}>{countAction}</Text>
          </View>
        )}
      </View>

      {/* ── Filtres ── */}
      <View style={{
        flexDirection: 'row',
        paddingHorizontal: 20, paddingVertical: 14,
        gap: 10,
      }}>
        {[
          { key: 'toutes' as const, label: 'Toutes', count: ORDONNANCES.length },
          { key: 'action' as const, label: 'Action requise', count: countAction },
        ].map(f => (
          <TouchableOpacity
            key={f.key}
            onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); setActiveFilter(f.key); }}
            style={{
              flexDirection: 'row', alignItems: 'center',
              paddingHorizontal: 16, paddingVertical: 8,
              borderRadius: theme.radius.pill,
              backgroundColor: activeFilter === f.key ? theme.colors.ebene : theme.colors.surface,
              borderWidth: 1.5,
              borderColor: activeFilter === f.key ? theme.colors.ebene : theme.colors.borderLight,
            }}
          >
            <Text style={{
              fontSize: 13, fontWeight: 'bold',
              color: activeFilter === f.key ? '#FFFFFF' : theme.colors.textSecondary,
            }}>
              {f.label}
            </Text>
            {f.count > 0 && (
              <View style={{
                marginLeft: 8, minWidth: 20, height: 18, borderRadius: 9,
                paddingHorizontal: 4,
                backgroundColor: activeFilter === f.key ? 'rgba(255,255,255,0.2)' : theme.colors.ivoire,
                alignItems: 'center', justifyContent: 'center',
              }}>
                <Text style={{
                  fontSize: 11, fontWeight: 'bold',
                  color: activeFilter === f.key ? '#FFFFFF' : theme.colors.textTertiary,
                }}>
                  {f.count}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 40 }}
      >
        {filtered.map((item, i) => (
          <OrdonnanceCard key={item.id} item={item} index={i} />
        ))}

        {filtered.length === 0 && (
          <View style={{ alignItems: 'center', marginTop: 60 }}>
            <Leaf size={48} color={theme.colors.textDisabled} />
            <Text style={{ fontSize: 16, color: theme.colors.textTertiary, marginTop: 16, textAlign: 'center' }}>
              Aucune ordonnance ici
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
