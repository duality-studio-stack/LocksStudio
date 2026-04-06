import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, Modal,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  ChevronLeft, Calendar, Clock, MapPin, Euro,
  CheckCircle, AlertCircle, XCircle, MessageCircle,
  Phone, Star, ClipboardList, X, RotateCcw,
} from 'lucide-react-native';
import { MotiView, AnimatePresence } from 'moti';
import * as Haptics from 'expo-haptics';

import { theme } from '@/constants/theme';

// ─── Mock data ────────────────────────────────────────────────────────────────

const ALL_RDVS: Record<string, {
  id: string; proName: string; proInitial: string; proRating: number;
  service: string; date: string; time: string; duration: string;
  location: string; price: string; status: 'confirmed' | 'pending' | 'done' | 'cancelled';
  note?: string; address: string; codePrestation?: string;
}> = {
  '1': {
    id: '1', proName: 'Malik Johnson', proInitial: 'M', proRating: 4.8,
    service: 'Entretien racines', date: 'Sam. 17 Mai 2025', time: '15:00',
    duration: '2h', location: 'Lyon 3e', address: '14 rue Vendôme, Lyon 3e',
    price: '60€', status: 'confirmed', codePrestation: '483 917',
    note: 'Prévoir cheveux propres et secs. Arrivez 5 min en avance.',
  },
  '2': {
    id: '2', proName: 'Chris Stylez', proInitial: 'C', proRating: 4.6,
    service: 'Soin détox complet', date: 'Ven. 23 Mai 2025', time: '10:00',
    duration: '1h30', location: 'Marseille 2e', address: '8 quai du Port, Marseille 2e',
    price: '45€', status: 'pending',
    note: 'RDV en attente de confirmation par le professionnel.',
  },
  '3': {
    id: '3', proName: 'Awa Diallo', proInitial: 'A', proRating: 5.0,
    service: 'Départ de locks classique', date: 'Dim. 2 Mars 2025', time: '13:30',
    duration: '4h', location: 'Paris 11e', address: '12 rue des Arts, Paris 11e',
    price: '120€', status: 'done',
  },
  '4': {
    id: '4', proName: 'Malik Johnson', proInitial: 'M', proRating: 4.8,
    service: 'Entretien racines', date: 'Lun. 10 Fév 2025', time: '11:00',
    duration: '2h', location: 'Lyon 3e', address: '14 rue Vendôme, Lyon 3e',
    price: '60€', status: 'done',
  },
  '5': {
    id: '5', proName: 'Awa Diallo', proInitial: 'A', proRating: 5.0,
    service: 'Entretien racines', date: 'Jeu. 12 Jan 2025', time: '16:30',
    duration: '2h', location: 'Paris 11e', address: '12 rue des Arts, Paris 11e',
    price: '60€', status: 'cancelled',
  },
};

const STATUS_CONFIG = {
  confirmed: { label: 'Confirmé', color: theme.colors.success, bg: theme.colors.successLight, icon: CheckCircle },
  pending:   { label: 'En attente', color: theme.colors.warning, bg: theme.colors.warningLight, icon: AlertCircle },
  done:      { label: 'Terminé', color: theme.colors.textTertiary, bg: theme.colors.ivoire, icon: CheckCircle },
  cancelled: { label: 'Annulé', color: theme.colors.error, bg: theme.colors.errorLight, icon: XCircle },
};

// ─── Components ───────────────────────────────────────────────────────────────

function InfoRow({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <View style={{
      flexDirection: 'row', alignItems: 'center',
      paddingVertical: 14, paddingHorizontal: 16,
      borderBottomWidth: 1, borderBottomColor: theme.colors.borderLight,
    }}>
      <View style={{
        width: 36, height: 36, borderRadius: 10,
        backgroundColor: theme.colors.ivoire,
        alignItems: 'center', justifyContent: 'center', marginRight: 14,
      }}>
        <Icon size={17} color={theme.colors.brunDore} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 11, color: theme.colors.textTertiary, marginBottom: 2 }}>{label}</Text>
        <Text style={{ fontSize: 14, fontWeight: '600', color: theme.colors.ebene }}>{value}</Text>
      </View>
    </View>
  );
}

// ─── Screen ───────────────────────────────────────────────────────────────────

export default function AppointmentDetailScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const rdv = ALL_RDVS[id ?? '1'];
  const statusCfg = STATUS_CONFIG[rdv.status];
  const StatusIcon = statusCfg.icon;

  const [cancelModal, setCancelModal] = useState(false);

  if (!rdv) return null;

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.backgroundWarm }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >

        {/* ── Hero header ── */}
        <View style={{
          backgroundColor: theme.colors.ebene,
          paddingTop: insets.top + 12,
          paddingBottom: 32,
          paddingHorizontal: 20,
        }}>
          {/* Nav */}
          <TouchableOpacity
            onPress={() => router.back()}
            style={{
              width: 40, height: 40, borderRadius: 20,
              backgroundColor: 'rgba(255,255,255,0.08)',
              alignItems: 'center', justifyContent: 'center',
              marginBottom: 24,
            }}
          >
            <ChevronLeft size={22} color="#FFFFFF" />
          </TouchableOpacity>

          {/* Pro avatar + info */}
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 20 }}>
            <View style={{
              width: 56, height: 56, borderRadius: 28,
              backgroundColor: 'rgba(255,255,255,0.12)',
              alignItems: 'center', justifyContent: 'center',
              marginRight: 16,
              borderWidth: 2, borderColor: 'rgba(255,255,255,0.15)',
            }}>
              <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#FFFFFF' }}>
                {rdv.proInitial}
              </Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 18, fontWeight: '800', color: '#FFFFFF', marginBottom: 3 }}>
                {rdv.proName}
              </Text>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Star size={12} color={theme.colors.orDoux} fill={theme.colors.orDoux} />
                <Text style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', marginLeft: 5 }}>
                  {rdv.proRating} · {rdv.location}
                </Text>
              </View>
            </View>
            {/* Status badge */}
            <View style={{
              flexDirection: 'row', alignItems: 'center',
              backgroundColor: statusCfg.bg,
              paddingHorizontal: 12, paddingVertical: 6,
              borderRadius: theme.radius.pill,
            }}>
              <StatusIcon size={12} color={statusCfg.color} />
              <Text style={{ fontSize: 11, fontWeight: 'bold', color: statusCfg.color, marginLeft: 5 }}>
                {statusCfg.label}
              </Text>
            </View>
          </View>

          {/* Service + price */}
          <View style={{
            backgroundColor: 'rgba(255,255,255,0.07)',
            borderRadius: theme.radius.md,
            padding: 16,
            flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
          }}>
            <View>
              <Text style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginBottom: 4 }}>PRESTATION</Text>
              <Text style={{ fontSize: 17, fontWeight: '700', color: '#FFFFFF' }}>{rdv.service}</Text>
              <Text style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', marginTop: 3 }}>{rdv.duration}</Text>
            </View>
            <Text style={{ fontSize: 28, fontWeight: '800', color: theme.colors.orDoux, letterSpacing: -1 }}>
              {rdv.price}
            </Text>
          </View>
        </View>

        {/* ── Infos pratiques ── */}
        <MotiView
          from={{ opacity: 0, translateY: 8 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 320 }}
          style={{ marginHorizontal: 20, marginTop: 24, marginBottom: 20 }}
        >
          <Text style={{ fontSize: 12, fontWeight: 'bold', color: theme.colors.textTertiary, letterSpacing: 0.8, marginBottom: 12 }}>
            INFORMATIONS
          </Text>
          <View style={{
            backgroundColor: theme.colors.surface,
            borderRadius: theme.radius.md,
            borderWidth: 1.5, borderColor: theme.colors.borderLight,
            overflow: 'hidden',
          }}>
            <InfoRow icon={Calendar} label="Date" value={rdv.date} />
            <InfoRow icon={Clock} label="Heure · Durée" value={`${rdv.time} — ${rdv.duration}`} />
            <View style={{ borderBottomWidth: 0 }}>
              <InfoRow icon={MapPin} label="Adresse" value={rdv.address} />
            </View>
          </View>
        </MotiView>

        {/* ── Code de prestation (si confirmé) ── */}
        {rdv.status === 'confirmed' && rdv.codePrestation && (
          <MotiView
            from={{ opacity: 0, translateY: 8 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 320, delay: 100 }}
            style={{ marginHorizontal: 20, marginBottom: 20 }}
          >
            <Text style={{ fontSize: 12, fontWeight: 'bold', color: theme.colors.textTertiary, letterSpacing: 0.8, marginBottom: 12 }}>
              CODE DE FIN DE PRESTATION
            </Text>
            <View style={{
              backgroundColor: theme.colors.surface,
              borderRadius: theme.radius.md,
              borderWidth: 2, borderColor: theme.colors.brunDore + '50',
              padding: 20,
              alignItems: 'center',
            }}>
              <Text style={{ fontSize: 11, color: theme.colors.textTertiary, marginBottom: 12 }}>
                Donnez ce code à votre coiffeuse en fin de séance
              </Text>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                {rdv.codePrestation.split('').map((d, i) =>
                  d === ' ' ? (
                    <View key={i} style={{ width: 10, alignItems: 'center', justifyContent: 'center' }}>
                      <View style={{ width: 4, height: 4, borderRadius: 2, backgroundColor: theme.colors.borderMedium }} />
                    </View>
                  ) : (
                    <View key={i} style={{
                      width: 44, height: 54, borderRadius: theme.radius.md,
                      backgroundColor: theme.colors.ebene,
                      alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Text style={{ fontSize: 24, fontWeight: '800', color: '#FFFFFF', fontFamily: theme.typography.fontDisplay }}>
                        {d}
                      </Text>
                    </View>
                  )
                )}
              </View>
            </View>
          </MotiView>
        )}

        {/* ── Note du pro ── */}
        {rdv.note && (
          <MotiView
            from={{ opacity: 0, translateY: 8 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 320, delay: 150 }}
            style={{ marginHorizontal: 20, marginBottom: 20 }}
          >
            <Text style={{ fontSize: 12, fontWeight: 'bold', color: theme.colors.textTertiary, letterSpacing: 0.8, marginBottom: 12 }}>
              NOTE DU PROFESSIONNEL
            </Text>
            <View style={{
              backgroundColor: theme.colors.ivoire,
              borderRadius: theme.radius.md,
              borderWidth: 1, borderColor: theme.colors.borderLight,
              padding: 16,
              flexDirection: 'row',
            }}>
              <AlertCircle size={16} color={theme.colors.brunDore} style={{ marginTop: 1, marginRight: 10 }} />
              <Text style={{ flex: 1, fontSize: 14, color: theme.colors.textSecondary, lineHeight: 22 }}>
                {rdv.note}
              </Text>
            </View>
          </MotiView>
        )}

        {/* ── Actions rapides ── */}
        {(rdv.status === 'confirmed' || rdv.status === 'pending') && (
          <MotiView
            from={{ opacity: 0, translateY: 8 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 320, delay: 200 }}
            style={{ marginHorizontal: 20, marginBottom: 20 }}
          >
            <Text style={{ fontSize: 12, fontWeight: 'bold', color: theme.colors.textTertiary, letterSpacing: 0.8, marginBottom: 12 }}>
              CONTACTER LE PROFESSIONNEL
            </Text>
            <View style={{ flexDirection: 'row', gap: 10 }}>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
                style={{
                  flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
                  paddingVertical: 14, borderRadius: theme.radius.md,
                  backgroundColor: theme.colors.surface,
                  borderWidth: 1.5, borderColor: theme.colors.borderLight,
                  gap: 8,
                }}
              >
                <MessageCircle size={17} color={theme.colors.ebene} />
                <Text style={{ fontSize: 14, fontWeight: '700', color: theme.colors.ebene }}>Message</Text>
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
                style={{
                  flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
                  paddingVertical: 14, borderRadius: theme.radius.md,
                  backgroundColor: theme.colors.surface,
                  borderWidth: 1.5, borderColor: theme.colors.borderLight,
                  gap: 8,
                }}
              >
                <Phone size={17} color={theme.colors.ebene} />
                <Text style={{ fontSize: 14, fontWeight: '700', color: theme.colors.ebene }}>Appeler</Text>
              </TouchableOpacity>
            </View>
          </MotiView>
        )}

        {/* ── Ordonnances reçues (si done) ── */}
        {rdv.status === 'done' && (
          <MotiView
            from={{ opacity: 0, translateY: 8 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 320, delay: 200 }}
            style={{ marginHorizontal: 20, marginBottom: 20 }}
          >
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); router.push('/locks-ordonnances'); }}
              style={{
                flexDirection: 'row', alignItems: 'center',
                backgroundColor: theme.colors.surface,
                borderRadius: theme.radius.md,
                borderWidth: 1.5, borderColor: theme.colors.borderLight,
                padding: 16, gap: 14,
              }}
            >
              <View style={{
                width: 42, height: 42, borderRadius: 12,
                backgroundColor: theme.colors.ivoire,
                alignItems: 'center', justifyContent: 'center',
              }}>
                <ClipboardList size={20} color={theme.colors.brunDore} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 14, fontWeight: '700', color: theme.colors.ebene }}>Ordonnance reçue</Text>
                <Text style={{ fontSize: 12, color: theme.colors.textTertiary, marginTop: 2 }}>
                  Conseils personnalisés de {rdv.proName}
                </Text>
              </View>
              <ChevronLeft size={18} color={theme.colors.textTertiary} style={{ transform: [{ rotate: '180deg' }] }} />
            </TouchableOpacity>
          </MotiView>
        )}

        {/* ── Renouveler (si done) ── */}
        {rdv.status === 'done' && (
          <MotiView
            from={{ opacity: 0, translateY: 8 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 320, delay: 250 }}
            style={{ marginHorizontal: 20, marginBottom: 8 }}
          >
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); router.push(`/pro/${rdv.id}`); }}
              style={{
                flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
                backgroundColor: theme.colors.ebene,
                borderRadius: theme.radius.pill,
                paddingVertical: 16, gap: 10,
              }}
            >
              <RotateCcw size={17} color="#FFFFFF" />
              <Text style={{ fontSize: 15, fontWeight: 'bold', color: '#FFFFFF' }}>
                Renouveler avec {rdv.proName}
              </Text>
            </TouchableOpacity>
          </MotiView>
        )}

      </ScrollView>

      {/* ── CTA bas (annuler si upcoming/pending) ── */}
      {(rdv.status === 'confirmed' || rdv.status === 'pending') && (
        <View style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          backgroundColor: theme.colors.surface,
          borderTopWidth: 1, borderTopColor: theme.colors.borderLight,
          paddingTop: 16, paddingBottom: insets.bottom + 16,
          paddingHorizontal: 20,
        }}>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); setCancelModal(true); }}
            style={{
              borderRadius: theme.radius.pill,
              paddingVertical: 16,
              alignItems: 'center',
              borderWidth: 1.5, borderColor: theme.colors.error + '60',
              backgroundColor: theme.colors.errorLight,
            }}
          >
            <Text style={{ fontSize: 15, fontWeight: '700', color: theme.colors.error }}>
              Annuler ce rendez-vous
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {/* ── Modal annulation ── */}
      <Modal visible={cancelModal} transparent animationType="fade">
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' }}>
          <MotiView
            from={{ translateY: 40, opacity: 0 }}
            animate={{ translateY: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            style={{
              backgroundColor: theme.colors.surface,
              borderTopLeftRadius: 24, borderTopRightRadius: 24,
              padding: 28, paddingBottom: insets.bottom + 24,
            }}
          >
            <View style={{ alignItems: 'center', marginBottom: 24 }}>
              <View style={{
                width: 56, height: 56, borderRadius: 28,
                backgroundColor: theme.colors.errorLight,
                alignItems: 'center', justifyContent: 'center', marginBottom: 16,
              }}>
                <XCircle size={28} color={theme.colors.error} />
              </View>
              <Text style={{ fontFamily: theme.typography.fontAccent, fontSize: 22, color: theme.colors.ebene, marginBottom: 8 }}>
                Annuler le RDV ?
              </Text>
              <Text style={{ fontSize: 14, color: theme.colors.textTertiary, textAlign: 'center', lineHeight: 22 }}>
                Cette action est irréversible. Des frais d'annulation peuvent s'appliquer selon la politique du professionnel.
              </Text>
            </View>
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); setCancelModal(false); router.back(); }}
              style={{
                backgroundColor: theme.colors.error,
                borderRadius: theme.radius.pill,
                paddingVertical: 16, alignItems: 'center', marginBottom: 12,
              }}
            >
              <Text style={{ fontSize: 15, fontWeight: 'bold', color: '#FFFFFF' }}>Confirmer l'annulation</Text>
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => setCancelModal(false)}
              style={{ paddingVertical: 14, alignItems: 'center' }}
            >
              <Text style={{ fontSize: 15, fontWeight: '600', color: theme.colors.textSecondary }}>Garder le rendez-vous</Text>
            </TouchableOpacity>
          </MotiView>
        </View>
      </Modal>
    </View>
  );
}
