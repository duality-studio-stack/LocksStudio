import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  ChevronLeft, CheckCircle, XCircle, Clock,
  CreditCard, ArrowDownLeft, AlertCircle, Receipt,
} from 'lucide-react-native';
import { MotiView } from 'moti';
import * as Haptics from 'expo-haptics';

import { theme } from '@/constants/theme';

// ─── Types ────────────────────────────────────────────────────────────────────

type PaymentStatus = 'paid' | 'refunded' | 'pending' | 'failed';
type PaymentMethod = 'card' | 'cash';

interface Payment {
  id: string;
  proName: string;
  service: string;
  date: string;
  amount: string;
  status: PaymentStatus;
  method: PaymentMethod;
  last4?: string;
  ordonnanceId?: string;
}

// ─── Mock data ─────────────────────────────────────────────────────────────────

const PAYMENTS: Payment[] = [
  {
    id: 'p1',
    proName: 'Awa Diallo',
    service: 'Départ de locks classique',
    date: 'Dim. 2 Mars 2025',
    amount: '120€',
    status: 'paid',
    method: 'card',
    last4: '4242',
    ordonnanceId: '1',
  },
  {
    id: 'p2',
    proName: 'Malik Johnson',
    service: 'Entretien racines',
    date: 'Lun. 10 Fév 2025',
    amount: '60€',
    status: 'paid',
    method: 'card',
    last4: '4242',
  },
  {
    id: 'p3',
    proName: 'Chris Stylez',
    service: 'Soin détox complet',
    date: 'Ven. 23 Jan 2025',
    amount: '45€',
    status: 'refunded',
    method: 'card',
    last4: '9871',
  },
  {
    id: 'p4',
    proName: 'Awa Diallo',
    service: 'Entretien racines',
    date: 'Jeu. 12 Jan 2025',
    amount: '60€',
    status: 'paid',
    method: 'cash',
  },
  {
    id: 'p5',
    proName: 'Malik Johnson',
    service: 'Coloration naturelle',
    date: 'Sam. 20 Déc 2024',
    amount: '90€',
    status: 'paid',
    method: 'card',
    last4: '4242',
    ordonnanceId: '2',
  },
  {
    id: 'p6',
    proName: 'Nadia Laurent',
    service: 'Consultation locks',
    date: 'Mar. 5 Nov 2024',
    amount: '30€',
    status: 'failed',
    method: 'card',
    last4: '0012',
  },
];

const STATUS_CONFIG: Record<PaymentStatus, {
  label: string; color: string; bg: string; icon: any;
}> = {
  paid: { label: 'Payé', color: theme.colors.success, bg: theme.colors.successLight, icon: CheckCircle },
  refunded: { label: 'Remboursé', color: theme.colors.brunDore, bg: theme.colors.ivoire, icon: ArrowDownLeft },
  pending: { label: 'En attente', color: theme.colors.warning, bg: theme.colors.warningLight, icon: Clock },
  failed: { label: 'Échoué', color: theme.colors.error, bg: theme.colors.errorLight, icon: XCircle },
};

type FilterTab = 'all' | 'paid' | 'refunded';

// ─── Composant carte paiement ─────────────────────────────────────────────────

function PaymentCard({ payment, index, onPress }: {
  payment: Payment; index: number; onPress?: () => void;
}) {
  const cfg = STATUS_CONFIG[payment.status];
  const StatusIcon = cfg.icon;

  return (
    <MotiView
      from={{ opacity: 0, translateY: 10 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: 'timing', duration: 280, delay: index * 60 }}
    >
      <TouchableOpacity
        activeOpacity={onPress ? 0.8 : 1}
        onPress={onPress}
        style={{
          backgroundColor: theme.colors.surface,
          borderRadius: theme.radius.md,
          borderWidth: 1.5, borderColor: theme.colors.borderLight,
          borderLeftWidth: 4, borderLeftColor: cfg.color,
          marginBottom: 12, overflow: 'hidden',
        }}
      >
        {/* Top row */}
        <View style={{
          flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
          paddingHorizontal: 16, paddingTop: 14, paddingBottom: 10,
        }}>
          <View style={{ flex: 1, marginRight: 10 }}>
            <Text style={{
              fontFamily: theme.typography.fontDisplay,
              fontSize: 16, color: theme.colors.ebene,
            }}>
              {payment.proName}
            </Text>
            <Text style={{ fontSize: 13, color: theme.colors.textSecondary, marginTop: 2 }}>
              {payment.service}
            </Text>
          </View>
          <Text style={{
            fontSize: 20, fontWeight: '800',
            color: payment.status === 'refunded' ? theme.colors.brunDore : theme.colors.ebene,
            letterSpacing: -0.5,
          }}>
            {payment.status === 'refunded' ? `+${payment.amount}` : payment.amount}
          </Text>
        </View>

        {/* Bottom bar */}
        <View style={{
          flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
          paddingHorizontal: 16, paddingVertical: 10,
          backgroundColor: theme.colors.ivoire,
          borderTopWidth: 1, borderTopColor: theme.colors.borderLight,
        }}>
          {/* Date + method */}
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <Text style={{ fontSize: 12, color: theme.colors.textTertiary }}>{payment.date}</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
              <CreditCard size={11} color={theme.colors.textDisabled} />
              <Text style={{ fontSize: 11, color: theme.colors.textDisabled }}>
                {payment.method === 'card' && payment.last4
                  ? `••• ${payment.last4}`
                  : 'Espèces'}
              </Text>
            </View>
          </View>

          {/* Status badge */}
          <View style={{
            flexDirection: 'row', alignItems: 'center',
            backgroundColor: cfg.bg,
            paddingHorizontal: 9, paddingVertical: 4,
            borderRadius: theme.radius.pill,
          }}>
            <StatusIcon size={11} color={cfg.color} />
            <Text style={{ fontSize: 11, fontWeight: 'bold', color: cfg.color, marginLeft: 4 }}>
              {cfg.label}
            </Text>
          </View>
        </View>

        {/* Lien ordonnance */}
        {payment.ordonnanceId && (
          <View style={{
            flexDirection: 'row', alignItems: 'center',
            paddingHorizontal: 16, paddingVertical: 9,
            borderTopWidth: 1, borderTopColor: theme.colors.borderLight,
          }}>
            <Receipt size={13} color={theme.colors.brunDore} />
            <Text style={{ fontSize: 12, color: theme.colors.brunDore, fontWeight: '600', marginLeft: 6 }}>
              Ordonnance liée disponible
            </Text>
          </View>
        )}
      </TouchableOpacity>
    </MotiView>
  );
}

// ─── Écran ────────────────────────────────────────────────────────────────────

export default function PaymentHistoryScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [filter, setFilter] = useState<FilterTab>('all');

  const filtered = filter === 'all'
    ? PAYMENTS
    : PAYMENTS.filter(p => p.status === filter);

  const totalPaid = PAYMENTS
    .filter(p => p.status === 'paid')
    .reduce((sum, p) => sum + parseInt(p.amount), 0);

  const totalRefunded = PAYMENTS
    .filter(p => p.status === 'refunded')
    .reduce((sum, p) => sum + parseInt(p.amount), 0);

  const FILTERS: { key: FilterTab; label: string }[] = [
    { key: 'all', label: 'Tout' },
    { key: 'paid', label: 'Payés' },
    { key: 'refunded', label: 'Remboursés' },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.backgroundWarm }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 60 }}
        showsVerticalScrollIndicator={false}
      >

        {/* ── Header ── */}
        <View style={{
          backgroundColor: theme.colors.ebene,
          paddingTop: insets.top + 12,
          paddingBottom: 28,
          paddingHorizontal: 20,
        }}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={{
              width: 40, height: 40, borderRadius: 20,
              backgroundColor: 'rgba(255,255,255,0.08)',
              alignItems: 'center', justifyContent: 'center',
              marginBottom: 20,
            }}
          >
            <ChevronLeft size={22} color="#FFFFFF" />
          </TouchableOpacity>

          <Text style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginBottom: 6 }}>
            HISTORIQUE DE PAIEMENT
          </Text>
          <MotiView
            from={{ opacity: 0, translateY: 8 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 18 }}
          >
            <Text style={{
              fontSize: 42, fontWeight: '800', color: '#FFFFFF',
              letterSpacing: -1.5, lineHeight: 46,
            }}>
              {totalPaid}€
            </Text>
          </MotiView>
          <Text style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', marginTop: 4 }}>
            dépensés en total
          </Text>
        </View>

        {/* ── Mini stats ── */}
        <MotiView
          from={{ opacity: 0, translateY: 6 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 300, delay: 80 }}
          style={{
            flexDirection: 'row',
            marginHorizontal: 20, marginTop: 20, marginBottom: 20,
            gap: 12,
          }}
        >
          {[
            {
              label: 'Transactions',
              value: `${PAYMENTS.filter(p => p.status === 'paid').length}`,
              color: theme.colors.ebene,
              icon: CheckCircle,
            },
            {
              label: 'Remboursements',
              value: `+${totalRefunded}€`,
              color: theme.colors.brunDore,
              icon: ArrowDownLeft,
            },
            {
              label: 'Alertes',
              value: `${PAYMENTS.filter(p => p.status === 'failed').length}`,
              color: theme.colors.error,
              icon: AlertCircle,
            },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <View key={stat.label} style={{
                flex: 1,
                backgroundColor: theme.colors.surface,
                borderRadius: theme.radius.md,
                borderWidth: 1.5, borderColor: theme.colors.borderLight,
                padding: 14,
                alignItems: 'center',
              }}>
                <Icon size={18} color={stat.color} />
                <Text style={{
                  fontSize: 18, fontWeight: '800',
                  color: stat.color, marginTop: 6, letterSpacing: -0.5,
                }}>
                  {stat.value}
                </Text>
                <Text style={{ fontSize: 10, color: theme.colors.textTertiary, marginTop: 3, textAlign: 'center' }}>
                  {stat.label}
                </Text>
              </View>
            );
          })}
        </MotiView>

        {/* ── Filtres ── */}
        <View style={{
          flexDirection: 'row',
          marginHorizontal: 20, marginBottom: 20,
          backgroundColor: theme.colors.ivoire,
          borderRadius: theme.radius.md,
          padding: 4,
          borderWidth: 1, borderColor: theme.colors.borderLight,
        }}>
          {FILTERS.map((f) => {
            const isActive = filter === f.key;
            return (
              <TouchableOpacity
                key={f.key}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  setFilter(f.key);
                }}
                style={{
                  flex: 1, paddingVertical: 9,
                  borderRadius: theme.radius.sm,
                  backgroundColor: isActive ? theme.colors.success : 'transparent',
                  alignItems: 'center',
                }}
              >
                <Text style={{
                  fontSize: 13, fontWeight: 'bold',
                  color: isActive ? '#FFFFFF' : theme.colors.textTertiary,
                }}>
                  {f.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* ── Section label ── */}
        <View style={{
          flexDirection: 'row', alignItems: 'center',
          marginHorizontal: 20, marginBottom: 12,
        }}>
          <View style={{
            width: 8, height: 8, borderRadius: 4,
            backgroundColor: theme.colors.success, marginRight: 8,
          }} />
          <Text style={{
            fontSize: 12, fontWeight: 'bold', letterSpacing: 0.5,
            color: theme.colors.success,
          }}>
            {filtered.length} PAIEMENT{filtered.length > 1 ? 'S' : ''}
          </Text>
        </View>

        {/* ── Liste ── */}
        <View style={{ paddingHorizontal: 20 }}>
          {filtered.map((payment, index) => (
            <PaymentCard
              key={payment.id}
              payment={payment}
              index={index}
            />
          ))}

          {filtered.length === 0 && (
            <View style={{ alignItems: 'center', marginTop: 60 }}>
              <CreditCard size={44} color={theme.colors.textDisabled} />
              <Text style={{ fontSize: 15, color: theme.colors.textTertiary, marginTop: 16 }}>
                Aucun paiement dans cette catégorie
              </Text>
            </View>
          )}
        </View>

      </ScrollView>
    </View>
  );
}
