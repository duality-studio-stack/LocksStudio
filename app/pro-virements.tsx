import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  ChevronLeft, ArrowDownLeft, Clock, CheckCircle,
  XCircle, TrendingUp, TrendingDown, Euro, ChevronDown,
  ChevronRight, Calendar,
} from 'lucide-react-native';
import { MotiView } from 'moti';
import * as Haptics from 'expo-haptics';

import { theme } from '@/constants/theme';

// ─── Types ────────────────────────────────────────────────────────────────────

type VirementStatus = 'recu' | 'en_transit' | 'echoue';

interface Virement {
  id: string;
  montant: string;
  montantBrut: string;
  fraisStripe: string;
  date: string;
  dateArrivee: string;
  periodeDebut: string;
  periodeFin: string;
  status: VirementStatus;
  nbTransactions: number;
  iban: string;
}

// ─── Mock data ────────────────────────────────────────────────────────────────

const VIREMENTS: Virement[] = [
  {
    id: 'vir_001',
    montant: '480,00 €',
    montantBrut: '494,70 €',
    fraisStripe: '14,70 €',
    date: '8 Avril 2025',
    dateArrivee: '10 Avril 2025',
    periodeDebut: '1 Avr',
    periodeFin: '7 Avr 2025',
    status: 'en_transit',
    nbTransactions: 8,
    iban: '••••• 189',
  },
  {
    id: 'vir_002',
    montant: '312,00 €',
    montantBrut: '320,78 €',
    fraisStripe: '8,78 €',
    date: '1 Avril 2025',
    dateArrivee: '3 Avril 2025',
    periodeDebut: '25 Mar',
    periodeFin: '31 Mar 2025',
    status: 'recu',
    nbTransactions: 5,
    iban: '••••• 189',
  },
  {
    id: 'vir_003',
    montant: '624,00 €',
    montantBrut: '641,60 €',
    fraisStripe: '17,60 €',
    date: '25 Mars 2025',
    dateArrivee: '27 Mars 2025',
    periodeDebut: '18 Mar',
    periodeFin: '24 Mar 2025',
    status: 'recu',
    nbTransactions: 10,
    iban: '••••• 189',
  },
  {
    id: 'vir_004',
    montant: '180,00 €',
    montantBrut: '184,80 €',
    fraisStripe: '4,80 €',
    date: '18 Mars 2025',
    dateArrivee: '20 Mars 2025',
    periodeDebut: '11 Mar',
    periodeFin: '17 Mar 2025',
    status: 'recu',
    nbTransactions: 3,
    iban: '••••• 189',
  },
  {
    id: 'vir_005',
    montant: '240,00 €',
    montantBrut: '246,80 €',
    fraisStripe: '6,80 €',
    date: '10 Mars 2025',
    dateArrivee: '12 Mars 2025',
    periodeDebut: '3 Mar',
    periodeFin: '9 Mar 2025',
    status: 'recu',
    nbTransactions: 4,
    iban: '••••• 189',
  },
  {
    id: 'vir_006',
    montant: '504,00 €',
    montantBrut: '518,60 €',
    fraisStripe: '14,60 €',
    date: '3 Mars 2025',
    dateArrivee: '5 Mars 2025',
    periodeDebut: '24 Fév',
    periodeFin: '2 Mar 2025',
    status: 'echoue',
    nbTransactions: 8,
    iban: '••••• 189',
  },
];

const STATUS_CONFIG: Record<VirementStatus, { label: string; color: string; bg: string; icon: any }> = {
  recu: {
    label: 'Reçu',
    color: theme.colors.success,
    bg: theme.colors.successLight,
    icon: CheckCircle,
  },
  en_transit: {
    label: 'En transit',
    color: theme.colors.warning,
    bg: theme.colors.warningLight,
    icon: Clock,
  },
  echoue: {
    label: 'Échoué',
    color: theme.colors.error,
    bg: theme.colors.errorLight,
    icon: XCircle,
  },
};

// ─── Carte virement ───────────────────────────────────────────────────────────

function VirementCard({ virement, index }: { virement: Virement; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const cfg = STATUS_CONFIG[virement.status];
  const StatusIcon = cfg.icon;

  return (
    <MotiView
      from={{ opacity: 0, translateY: 8 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: 'timing', duration: 280, delay: index * 60 }}
    >
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); setExpanded(v => !v); }}
        style={{
          backgroundColor: theme.colors.surface,
          borderRadius: theme.radius.md,
          borderWidth: 1.5,
          borderColor: virement.status === 'en_transit' ? theme.colors.warning : theme.colors.borderLight,
          marginBottom: 12,
          overflow: 'hidden',
        }}
      >
        {/* ── Ligne principale ── */}
        <View style={{
          flexDirection: 'row', alignItems: 'center',
          paddingHorizontal: 16, paddingVertical: 16,
        }}>
          {/* Icône */}
          <View style={{
            width: 44, height: 44, borderRadius: 22,
            backgroundColor: cfg.bg,
            alignItems: 'center', justifyContent: 'center', marginRight: 14,
          }}>
            <StatusIcon size={20} color={cfg.color} />
          </View>

          {/* Infos */}
          <View style={{ flex: 1 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
              <Text style={{ fontSize: 16, fontWeight: '800', color: theme.colors.ebene, letterSpacing: -0.5 }}>
                {virement.montant}
              </Text>
              <View style={{
                marginLeft: 10, paddingHorizontal: 8, paddingVertical: 3,
                borderRadius: theme.radius.pill, backgroundColor: cfg.bg,
              }}>
                <Text style={{ fontSize: 10, fontWeight: 'bold', color: cfg.color }}>
                  {cfg.label}
                </Text>
              </View>
            </View>
            <Text style={{ fontSize: 12, color: theme.colors.textTertiary }}>
              {virement.periodeDebut} – {virement.periodeFin} · {virement.nbTransactions} transactions
            </Text>
          </View>

          {/* Date + chevron */}
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={{ fontSize: 12, fontWeight: '600', color: theme.colors.textSecondary }}>
              {virement.date}
            </Text>
            <View style={{ marginTop: 6 }}>
              {expanded
                ? <ChevronDown size={16} color={theme.colors.textDisabled} />
                : <ChevronRight size={16} color={theme.colors.textDisabled} />
              }
            </View>
          </View>
        </View>

        {/* ── Détail expandable ── */}
        {expanded && (
          <View style={{
            borderTopWidth: 1, borderTopColor: theme.colors.borderLight,
            backgroundColor: theme.colors.backgroundWarm,
            paddingHorizontal: 16, paddingVertical: 14,
            gap: 10,
          }}>
            {[
              { label: 'Montant brut', value: virement.montantBrut, color: theme.colors.ebene },
              { label: 'Frais Stripe (2,9% + 0,30€)', value: `- ${virement.fraisStripe}`, color: theme.colors.error },
              { label: 'Montant net viré', value: virement.montant, color: theme.colors.success, bold: true },
              { label: 'Arrivée sur le compte', value: virement.dateArrivee, color: theme.colors.textSecondary },
              { label: 'IBAN destinataire', value: virement.iban, color: theme.colors.textSecondary },
              { label: 'Référence', value: virement.id, color: theme.colors.textDisabled },
            ].map((row, i) => (
              <View key={row.label} style={{
                flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
                paddingBottom: i < 5 ? 10 : 0,
                borderBottomWidth: i < 5 ? 1 : 0,
                borderBottomColor: theme.colors.borderLight,
              }}>
                <Text style={{ fontSize: 12, color: theme.colors.textTertiary }}>{row.label}</Text>
                <Text style={{
                  fontSize: 13,
                  fontWeight: row.bold ? 'bold' : '600',
                  color: row.color,
                }}>
                  {row.value}
                </Text>
              </View>
            ))}
          </View>
        )}
      </TouchableOpacity>
    </MotiView>
  );
}

// ─── Écran principal ──────────────────────────────────────────────────────────

export default function ProVirementsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [activePeriode, setActivePeriode] = useState<'tout' | 'mois' | 'trimestre'>('tout');

  const totalRecu = VIREMENTS.filter(v => v.status === 'recu').length;
  const totalMontant = '2 340,00 €';
  const totalFrais = '66,68 €';

  const filtered = activePeriode === 'tout'
    ? VIREMENTS
    : activePeriode === 'mois'
      ? VIREMENTS.slice(0, 2)
      : VIREMENTS.slice(0, 4);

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
          <Text style={{ fontFamily: theme.typography.fontDisplay, fontSize: 18, color: theme.colors.ebene }}>
            Historique des virements
          </Text>
          <Text style={{ fontSize: 12, color: theme.colors.textTertiary, marginTop: 2 }}>
            Via Stripe — automatique tous les 7 jours
          </Text>
        </View>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 20, paddingBottom: 60 }}
      >

        {/* ── Résumé global ── */}
        <MotiView
          from={{ opacity: 0, translateY: 8 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 300 }}
          style={{ marginBottom: 24 }}
        >
          <View style={{
            backgroundColor: theme.colors.ebene,
            borderRadius: theme.radius.md,
            padding: 20,
          }}>
            {/* Ligne principale */}
            <View style={{ flexDirection: 'row', alignItems: 'flex-end', marginBottom: 4 }}>
              <ArrowDownLeft size={20} color={theme.colors.success} />
              <Text style={{
                fontSize: 34, fontWeight: '800', color: '#FFFFFF',
                letterSpacing: -1, marginLeft: 8,
              }}>
                {totalMontant}
              </Text>
            </View>
            <Text style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', marginBottom: 20 }}>
              Total net reçu depuis le début
            </Text>

            {/* Stats row */}
            <View style={{ flexDirection: 'row' }}>
              {[
                { label: 'Virements reçus', value: `${totalRecu}`, icon: CheckCircle, color: theme.colors.success },
                { label: 'En transit', value: '1', icon: Clock, color: theme.colors.warning },
                { label: 'Frais Stripe', value: totalFrais, icon: TrendingDown, color: theme.colors.error },
              ].map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <View
                    key={stat.label}
                    style={{
                      flex: 1, alignItems: 'center',
                      borderRightWidth: i < 2 ? 1 : 0,
                      borderRightColor: 'rgba(255,255,255,0.1)',
                    }}
                  >
                    <Icon size={14} color={stat.color} />
                    <Text style={{ fontSize: 16, fontWeight: '800', color: '#FFFFFF', marginTop: 6 }}>
                      {stat.value}
                    </Text>
                    <Text style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)', marginTop: 2, textAlign: 'center' }}>
                      {stat.label}
                    </Text>
                  </View>
                );
              })}
            </View>
          </View>
        </MotiView>

        {/* ── Prochaine échéance ── */}
        <MotiView
          from={{ opacity: 0, translateY: 8 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 300, delay: 80 }}
          style={{ marginBottom: 24 }}
        >
          <View style={{
            flexDirection: 'row', alignItems: 'center',
            backgroundColor: theme.colors.warningLight,
            borderRadius: theme.radius.md,
            borderWidth: 1.5, borderColor: theme.colors.warning + '50',
            padding: 16,
          }}>
            <View style={{
              width: 40, height: 40, borderRadius: 20,
              backgroundColor: theme.colors.warning + '20',
              alignItems: 'center', justifyContent: 'center', marginRight: 14,
            }}>
              <Clock size={20} color={theme.colors.warning} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 14, fontWeight: 'bold', color: theme.colors.warning }}>
                Virement en cours
              </Text>
              <Text style={{ fontSize: 12, color: theme.colors.textSecondary, marginTop: 3 }}>
                480,00 € · Arrivée prévue le 10 Avril 2025
              </Text>
            </View>
            <TrendingUp size={18} color={theme.colors.warning} />
          </View>
        </MotiView>

        {/* ── Filtres période ── */}
        <MotiView
          from={{ opacity: 0, translateY: 8 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 300, delay: 140 }}
          style={{ marginBottom: 20 }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Calendar size={14} color={theme.colors.textTertiary} />
            <Text style={{ fontSize: 12, color: theme.colors.textTertiary, marginRight: 4 }}>Période :</Text>
            {[
              { key: 'tout' as const, label: 'Tout' },
              { key: 'trimestre' as const, label: '3 mois' },
              { key: 'mois' as const, label: 'Ce mois' },
            ].map(p => (
              <TouchableOpacity
                key={p.key}
                onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); setActivePeriode(p.key); }}
                style={{
                  paddingHorizontal: 14, paddingVertical: 7,
                  borderRadius: theme.radius.pill,
                  backgroundColor: activePeriode === p.key ? theme.colors.ebene : theme.colors.surface,
                  borderWidth: 1.5,
                  borderColor: activePeriode === p.key ? theme.colors.ebene : theme.colors.borderLight,
                }}
              >
                <Text style={{
                  fontSize: 13, fontWeight: 'bold',
                  color: activePeriode === p.key ? '#FFFFFF' : theme.colors.textSecondary,
                }}>
                  {p.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </MotiView>

        {/* ── Section header virements ── */}
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 14 }}>
          <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: theme.colors.success, marginRight: 8 }} />
          <Text style={{ fontSize: 13, fontWeight: 'bold', color: theme.colors.success, letterSpacing: 0.5 }}>
            {filtered.length} VIREMENT{filtered.length > 1 ? 'S' : ''}
          </Text>
        </View>

        {/* ── Liste virements ── */}
        {filtered.map((v, i) => (
          <VirementCard key={v.id} virement={v} index={i} />
        ))}

        {/* ── Info frais Stripe ── */}
        <MotiView
          from={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ type: 'timing', duration: 300, delay: 400 }}
          style={{
            flexDirection: 'row', alignItems: 'flex-start',
            backgroundColor: theme.colors.ivoire,
            borderRadius: theme.radius.md,
            padding: 14, marginTop: 8,
            borderWidth: 1, borderColor: theme.colors.borderLight,
          }}
        >
          <Euro size={14} color={theme.colors.textDisabled} style={{ marginTop: 1 }} />
          <Text style={{ fontSize: 12, color: theme.colors.textDisabled, marginLeft: 8, flex: 1, lineHeight: 18 }}>
            Les frais Stripe correspondent à 2,9% + 0,30€ par transaction. Les virements sont effectués automatiquement tous les 7 jours ouvrés.
          </Text>
        </MotiView>

      </ScrollView>
    </View>
  );
}
