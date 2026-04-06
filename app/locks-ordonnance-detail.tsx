import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, Modal } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  ChevronLeft, Droplets, Leaf, Scissors, Clock, CalendarClock,
  Bell, CheckCircle, XCircle, Calendar, Star, MessageCircle,
  CreditCard, ChevronRight,
} from 'lucide-react-native';
import { MotiView, AnimatePresence } from 'moti';
import * as Haptics from 'expo-haptics';

import { theme } from '@/constants/theme';

// ─── Types ────────────────────────────────────────────────────────────────────

type FrequenceUnit = 'jour' | 'semaine' | 'mois';

interface ConseilItem {
  id: string;
  type: 'huile' | 'soin' | 'entretien' | 'autre';
  titre: string;
  description: string;
  frequenceVal: string;
  frequenceUnit: FrequenceUnit;
}

interface OrdonnanceDetail {
  id: string;
  proName: string;
  proAvatar: string;
  proNote: number;
  date: string;
  service: string;
  introNote: string;
  conseils: ConseilItem[];
  noteDefrisage: string;
  rdvPropose?: {
    date: string;
    time: string;
    service: string;
  };
  hasRappel: boolean;
  rappelJours: number;
  paiement: {
    montant: string;
    methode: 'card' | 'cash';
    last4?: string;
    statut: 'paid' | 'pending';
  };
}

// ─── Mock data ────────────────────────────────────────────────────────────────

const getOrdonnance = (id: string): OrdonnanceDetail => ({
  id,
  proName: 'Awa Diallo',
  proAvatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&h=200&fit=crop&crop=face',
  proNote: 5,
  date: 'Dimanche 2 Mars 2025',
  service: 'Entretien racines',
  introNote: 'Suite à votre séance d\'entretien, voici mes recommandations personnalisées pour maintenir vos locks en pleine santé jusqu\'à notre prochain rendez-vous. Suivez ces conseils régulièrement pour de beaux résultats !',
  conseils: [
    {
      id: '1',
      type: 'huile',
      titre: 'Huile de coco vierge',
      description: 'Appliquer en petite quantité sur les racines et les locks de la racine jusqu\'aux pointes. Masser doucement le cuir chevelu pendant 2-3 minutes.',
      frequenceVal: '2',
      frequenceUnit: 'semaine',
    },
    {
      id: '2',
      type: 'soin',
      titre: 'Spray aloe vera',
      description: 'Vaporiser légèrement sur l\'ensemble des locks pour maintenir l\'hydratation. Idéal le matin avant de sortir.',
      frequenceVal: '1',
      frequenceUnit: 'jour',
    },
    {
      id: '3',
      type: 'soin',
      titre: 'Beurre de karité',
      description: 'Appliquer sur les pointes uniquement pour nourrir en profondeur et éviter la casse.',
      frequenceVal: '1',
      frequenceUnit: 'semaine',
    },
    {
      id: '4',
      type: 'entretien',
      titre: 'Bonnets de nuit en satin',
      description: 'Porter un bonnet en satin chaque nuit pour préserver l\'hydratation et réduire la friction.',
      frequenceVal: '1',
      frequenceUnit: 'jour',
    },
  ],
  noteDefrisage: 'Ne pas défaire les locks avant 3 semaines minimum. Pour le démontage, bien huiler les racines 48h avant la séance. Évitez les produits à base d\'alcool qui assèchent les locks.',
  rdvPropose: {
    date: 'Mercredi 4 Juin 2025',
    time: '10:00',
    service: 'Entretien racines',
  },
  hasRappel: true,
  rappelJours: 7,
  paiement: {
    montant: '120€',
    methode: 'card',
    last4: '4242',
    statut: 'paid',
  },
});

// ─── Config types ─────────────────────────────────────────────────────────────

const TYPE_CONFIG = {
  huile: { icon: Droplets, color: '#C49A3C', bg: '#FDF5E6', label: 'Huile' },
  soin: { icon: Leaf, color: theme.colors.success, bg: theme.colors.successLight, label: 'Soin' },
  entretien: { icon: Scissors, color: theme.colors.brunDore, bg: theme.colors.ivoire, label: 'Entretien' },
  autre: { icon: Clock, color: theme.colors.textSecondary, bg: theme.colors.creme, label: 'Autre' },
};

// ─── Écran ────────────────────────────────────────────────────────────────────

export default function LocksOrdonnanceDetailScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const ordonnance = getOrdonnance(id ?? '1');

  const [rdvStatus, setRdvStatus] = useState<'pending' | 'accepted' | 'refused'>('pending');
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [pendingAction, setPendingAction] = useState<'accept' | 'refuse' | null>(null);

  function handleRdvAction(action: 'accept' | 'refuse') {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setPendingAction(action);
    setShowConfirmModal(true);
  }

  function confirmAction() {
    Haptics.notificationAsync(
      pendingAction === 'accept'
        ? Haptics.NotificationFeedbackType.Success
        : Haptics.NotificationFeedbackType.Warning
    );
    setRdvStatus(pendingAction === 'accept' ? 'accepted' : 'refused');
    setShowConfirmModal(false);
  }

  return (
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
        <Text style={{ fontFamily: theme.typography.fontDisplay, fontSize: 17, color: theme.colors.ebene }}>
          Mon Ordonnance
        </Text>
        <TouchableOpacity
          onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
          style={{
            width: 40, height: 40, borderRadius: 20,
            backgroundColor: theme.colors.backgroundWarm,
            alignItems: 'center', justifyContent: 'center',
            borderWidth: 1, borderColor: theme.colors.borderLight,
          }}
        >
          <MessageCircle size={18} color={theme.colors.brunDore} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 60 }}
      >

        {/* ── Banner pro ── */}
        <MotiView
          from={{ opacity: 0, translateY: 8 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 300 }}
          style={{
            backgroundColor: theme.colors.ebene,
            marginHorizontal: 20, marginTop: 20,
            borderRadius: theme.radius.md,
            padding: 20,
            flexDirection: 'row', alignItems: 'center',
          }}
        >
          <Image
            source={{ uri: ordonnance.proAvatar }}
            style={{ width: 56, height: 56, borderRadius: 28, borderWidth: 2, borderColor: theme.colors.brunDore }}
          />
          <View style={{ flex: 1, marginLeft: 14 }}>
            <Text style={{ fontSize: 17, fontWeight: 'bold', color: '#FFFFFF' }}>{ordonnance.proName}</Text>
            <Text style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginTop: 3 }}>
              {ordonnance.service} · {ordonnance.date}
            </Text>
            <View style={{ flexDirection: 'row', marginTop: 6 }}>
              {Array.from({ length: ordonnance.proNote }).map((_, i) => (
                <Star key={i} size={12} color="#C49A3C" fill="#C49A3C" style={{ marginRight: 2 }} />
              ))}
            </View>
          </View>
          <View style={{
            paddingHorizontal: 12, paddingVertical: 7,
            backgroundColor: 'rgba(255,255,255,0.08)',
            borderRadius: theme.radius.pill,
          }}>
            <Text style={{ fontSize: 11, fontWeight: 'bold', color: 'rgba(255,255,255,0.7)' }}>
              ORDONNANCE
            </Text>
          </View>
        </MotiView>

        {/* ── Message intro ── */}
        <MotiView
          from={{ opacity: 0, translateY: 8 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 300, delay: 80 }}
          style={{ paddingHorizontal: 20, marginTop: 24 }}
        >
          <View style={{
            backgroundColor: theme.colors.surface,
            borderRadius: theme.radius.md,
            borderWidth: 1.5, borderColor: theme.colors.borderLight,
            padding: 18,
          }}>
            <Text style={{
              fontFamily: theme.typography.fontAccent,
              fontSize: 14, color: theme.colors.textSecondary,
              lineHeight: 24, fontStyle: 'italic',
            }}>
              "{ordonnance.introNote}"
            </Text>
          </View>
        </MotiView>

        {/* ── Recommandations ── */}
        <MotiView
          from={{ opacity: 0, translateY: 8 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 300, delay: 160 }}
          style={{ paddingHorizontal: 20, marginTop: 28 }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 14 }}>
            <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: theme.colors.success, marginRight: 8 }} />
            <Text style={{ fontSize: 13, fontWeight: 'bold', color: theme.colors.success, letterSpacing: 0.5 }}>
              RECOMMANDATIONS ({ordonnance.conseils.length})
            </Text>
          </View>

          {ordonnance.conseils.map((c, i) => {
            const cfg = TYPE_CONFIG[c.type];
            const Icon = cfg.icon;
            return (
              <MotiView
                key={c.id}
                from={{ opacity: 0, translateX: -8 }}
                animate={{ opacity: 1, translateX: 0 }}
                transition={{ type: 'timing', duration: 280, delay: 180 + i * 60 }}
                style={{
                  backgroundColor: theme.colors.surface,
                  borderRadius: theme.radius.md,
                  borderWidth: 1.5, borderColor: theme.colors.borderLight,
                  borderLeftWidth: 4, borderLeftColor: cfg.color,
                  marginBottom: 12, overflow: 'hidden',
                }}
              >
                {/* Header conseil */}
                <View style={{
                  flexDirection: 'row', alignItems: 'center',
                  paddingHorizontal: 16, paddingTop: 14, paddingBottom: 10,
                }}>
                  <View style={{
                    width: 34, height: 34, borderRadius: 17,
                    backgroundColor: cfg.bg,
                    alignItems: 'center', justifyContent: 'center',
                    marginRight: 12,
                  }}>
                    <Icon size={16} color={cfg.color} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 14, fontWeight: 'bold', color: theme.colors.ebene }}>{c.titre}</Text>
                    <View style={{
                      flexDirection: 'row', alignItems: 'center', marginTop: 3,
                      backgroundColor: cfg.bg, alignSelf: 'flex-start',
                      paddingHorizontal: 8, paddingVertical: 3, borderRadius: theme.radius.pill,
                    }}>
                      <Clock size={10} color={cfg.color} />
                      <Text style={{ fontSize: 11, fontWeight: 'bold', color: cfg.color, marginLeft: 4 }}>
                        {c.frequenceVal}× par {c.frequenceUnit}
                      </Text>
                    </View>
                  </View>
                </View>
                <View style={{
                  paddingHorizontal: 16, paddingBottom: 14,
                  borderTopWidth: 1, borderTopColor: theme.colors.borderLight,
                  paddingTop: 12, backgroundColor: theme.colors.backgroundWarm,
                }}>
                  <Text style={{ fontSize: 13, color: theme.colors.textSecondary, lineHeight: 20 }}>
                    {c.description}
                  </Text>
                </View>
              </MotiView>
            );
          })}
        </MotiView>

        {/* ── Note démontage ── */}
        <MotiView
          from={{ opacity: 0, translateY: 8 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 300, delay: 300 }}
          style={{ paddingHorizontal: 20, marginTop: 24 }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
            <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: theme.colors.brunDore, marginRight: 8 }} />
            <Text style={{ fontSize: 13, fontWeight: 'bold', color: theme.colors.brunDore, letterSpacing: 0.5 }}>
              CONSEILS DÉMONTAGE
            </Text>
          </View>
          <View style={{
            backgroundColor: theme.colors.surface,
            borderRadius: theme.radius.md,
            borderWidth: 1.5, borderColor: theme.colors.borderLight,
            borderLeftWidth: 4, borderLeftColor: theme.colors.brunDore,
            padding: 16,
          }}>
            <Text style={{ fontSize: 13, color: theme.colors.textSecondary, lineHeight: 22 }}>
              {ordonnance.noteDefrisage}
            </Text>
          </View>
        </MotiView>

        {/* ── Recap paiement ── */}
        <MotiView
          from={{ opacity: 0, translateY: 8 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 300, delay: 360 }}
          style={{ paddingHorizontal: 20, marginTop: 24 }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
            <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: theme.colors.ebene, marginRight: 8 }} />
            <Text style={{ fontSize: 13, fontWeight: 'bold', color: theme.colors.ebene, letterSpacing: 0.5 }}>
              PAIEMENT DE LA PRESTATION
            </Text>
          </View>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => router.push('/payment-history' as any)}
            style={{
              backgroundColor: theme.colors.surface,
              borderRadius: theme.radius.md,
              borderWidth: 1.5, borderColor: theme.colors.borderLight,
              overflow: 'hidden',
            }}
          >
            {/* Montant principal */}
            <View style={{
              flexDirection: 'row', alignItems: 'center',
              padding: 18,
              backgroundColor: ordonnance.paiement.statut === 'paid'
                ? theme.colors.successLight
                : theme.colors.warningLight,
            }}>
              <View style={{
                width: 48, height: 48, borderRadius: 24,
                backgroundColor: ordonnance.paiement.statut === 'paid'
                  ? theme.colors.success
                  : theme.colors.warning,
                alignItems: 'center', justifyContent: 'center',
                marginRight: 14,
              }}>
                <CreditCard size={22} color="#FFFFFF" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{
                  fontSize: 26, fontWeight: '800',
                  color: theme.colors.ebene, letterSpacing: -1,
                }}>
                  {ordonnance.paiement.montant}
                </Text>
                <Text style={{ fontSize: 12, color: theme.colors.textSecondary, marginTop: 2 }}>
                  {ordonnance.paiement.statut === 'paid' ? 'Paiement confirmé' : 'En attente de paiement'}
                  {ordonnance.paiement.methode === 'card' && ordonnance.paiement.last4
                    ? ` · Carte ••• ${ordonnance.paiement.last4}`
                    : ' · Espèces'}
                </Text>
              </View>
              <View style={{
                flexDirection: 'row', alignItems: 'center',
                backgroundColor: ordonnance.paiement.statut === 'paid'
                  ? theme.colors.success + '20'
                  : theme.colors.warning + '20',
                paddingHorizontal: 10, paddingVertical: 5,
                borderRadius: theme.radius.pill,
              }}>
                {ordonnance.paiement.statut === 'paid'
                  ? <CheckCircle size={13} color={theme.colors.success} />
                  : <Clock size={13} color={theme.colors.warning} />
                }
                <Text style={{
                  fontSize: 11, fontWeight: 'bold', marginLeft: 4,
                  color: ordonnance.paiement.statut === 'paid'
                    ? theme.colors.success
                    : theme.colors.warning,
                }}>
                  {ordonnance.paiement.statut === 'paid' ? 'Payé' : 'En attente'}
                </Text>
              </View>
            </View>

            {/* Lien vers historique */}
            <View style={{
              flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
              paddingHorizontal: 18, paddingVertical: 12,
              borderTopWidth: 1, borderTopColor: theme.colors.borderLight,
            }}>
              <Text style={{ fontSize: 13, color: theme.colors.brunDore, fontWeight: '600' }}>
                Voir tout l'historique de paiement
              </Text>
              <ChevronRight size={16} color={theme.colors.brunDore} />
            </View>
          </TouchableOpacity>
        </MotiView>

        {/* ── RDV proposé ── */}
        {ordonnance.rdvPropose && (
          <MotiView
            from={{ opacity: 0, translateY: 8 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 300, delay: 380 }}
            style={{ paddingHorizontal: 20, marginTop: 28 }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 14 }}>
              <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: '#C49A3C', marginRight: 8 }} />
              <Text style={{ fontSize: 13, fontWeight: 'bold', color: '#C49A3C', letterSpacing: 0.5 }}>
                PROCHAIN RENDEZ-VOUS PROPOSÉ
              </Text>
            </View>

            <View style={{
              backgroundColor: theme.colors.surface,
              borderRadius: theme.radius.md,
              borderWidth: 1.5,
              borderColor: rdvStatus === 'accepted'
                ? theme.colors.success
                : rdvStatus === 'refused'
                  ? theme.colors.error
                  : '#C49A3C',
              overflow: 'hidden',
            }}>
              {/* RDV info */}
              <View style={{
                flexDirection: 'row', alignItems: 'center',
                padding: 18,
                backgroundColor: rdvStatus === 'accepted'
                  ? theme.colors.successLight
                  : rdvStatus === 'refused'
                    ? theme.colors.errorLight
                    : '#FDF5E6',
              }}>
                <View style={{
                  width: 48, height: 48, borderRadius: 24,
                  backgroundColor: rdvStatus === 'accepted' ? theme.colors.success
                    : rdvStatus === 'refused' ? theme.colors.error
                      : '#C49A3C',
                  alignItems: 'center', justifyContent: 'center', marginRight: 14,
                }}>
                  {rdvStatus === 'accepted' ? (
                    <CheckCircle size={24} color="#FFFFFF" />
                  ) : rdvStatus === 'refused' ? (
                    <XCircle size={24} color="#FFFFFF" />
                  ) : (
                    <CalendarClock size={24} color="#FFFFFF" />
                  )}
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 16, fontWeight: 'bold', color: theme.colors.ebene }}>
                    {ordonnance.rdvPropose.service}
                  </Text>
                  <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
                    <Calendar size={13} color={theme.colors.textTertiary} />
                    <Text style={{ fontSize: 13, color: theme.colors.textSecondary, marginLeft: 6, fontWeight: '600' }}>
                      {ordonnance.rdvPropose.date}
                    </Text>
                  </View>
                  <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 2 }}>
                    <Clock size={13} color={theme.colors.textTertiary} />
                    <Text style={{ fontSize: 13, color: theme.colors.textSecondary, marginLeft: 6 }}>
                      {ordonnance.rdvPropose.time}
                    </Text>
                  </View>
                </View>
              </View>

              {/* Actions */}
              {rdvStatus === 'pending' && (
                <View style={{
                  flexDirection: 'row', gap: 12,
                  padding: 14,
                  borderTopWidth: 1, borderTopColor: theme.colors.borderLight,
                }}>
                  <TouchableOpacity
                    activeOpacity={0.85}
                    onPress={() => handleRdvAction('refuse')}
                    style={{
                      flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
                      paddingVertical: 12,
                      borderRadius: theme.radius.pill,
                      backgroundColor: theme.colors.errorLight,
                      borderWidth: 1.5, borderColor: theme.colors.error,
                    }}
                  >
                    <XCircle size={16} color={theme.colors.error} />
                    <Text style={{ fontSize: 14, fontWeight: 'bold', color: theme.colors.error, marginLeft: 8 }}>
                      Refuser
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    activeOpacity={0.85}
                    onPress={() => handleRdvAction('accept')}
                    style={{
                      flex: 2, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
                      paddingVertical: 12,
                      borderRadius: theme.radius.pill,
                      backgroundColor: theme.colors.success,
                    }}
                  >
                    <CheckCircle size={16} color="#FFFFFF" />
                    <Text style={{ fontSize: 14, fontWeight: 'bold', color: '#FFFFFF', marginLeft: 8 }}>
                      Confirmer le RDV
                    </Text>
                  </TouchableOpacity>
                </View>
              )}

              {rdvStatus === 'accepted' && (
                <View style={{
                  flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
                  padding: 14, gap: 8,
                  borderTopWidth: 1, borderTopColor: theme.colors.borderLight,
                }}>
                  <CheckCircle size={16} color={theme.colors.success} />
                  <Text style={{ fontSize: 14, fontWeight: 'bold', color: theme.colors.success }}>
                    RDV confirmé — À bientôt !
                  </Text>
                </View>
              )}

              {rdvStatus === 'refused' && (
                <View style={{
                  flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
                  padding: 14, gap: 8,
                  borderTopWidth: 1, borderTopColor: theme.colors.borderLight,
                }}>
                  <XCircle size={16} color={theme.colors.error} />
                  <Text style={{ fontSize: 14, fontWeight: '600', color: theme.colors.error }}>
                    RDV refusé
                  </Text>
                </View>
              )}
            </View>
          </MotiView>
        )}

        {/* ── Rappel info ── */}
        {ordonnance.hasRappel && (
          <MotiView
            from={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ type: 'timing', duration: 300, delay: 460 }}
            style={{
              marginHorizontal: 20, marginTop: 16, marginBottom: 8,
              flexDirection: 'row', alignItems: 'center',
              backgroundColor: theme.colors.ivoire,
              borderRadius: theme.radius.md,
              padding: 14,
              borderWidth: 1, borderColor: theme.colors.borderLight,
            }}
          >
            <Bell size={16} color={theme.colors.warning} />
            <Text style={{ fontSize: 13, color: theme.colors.textSecondary, marginLeft: 10, flex: 1 }}>
              Un rappel vous sera envoyé dans{' '}
              <Text style={{ fontWeight: 'bold', color: theme.colors.warning }}>
                {ordonnance.rappelJours} jours
              </Text>
              {' '}par votre pro.
            </Text>
          </MotiView>
        )}

      </ScrollView>

      {/* ── Modal confirmation ── */}
      <Modal transparent visible={showConfirmModal} animationType="fade">
        <View style={{
          flex: 1, backgroundColor: 'rgba(0,0,0,0.5)',
          alignItems: 'center', justifyContent: 'center',
          paddingHorizontal: 30,
        }}>
          <MotiView
            from={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 220 }}
            style={{
              backgroundColor: theme.colors.surface,
              borderRadius: theme.radius.xl,
              padding: 28,
              width: '100%',
            }}
          >
            <View style={{
              width: 60, height: 60, borderRadius: 30,
              backgroundColor: pendingAction === 'accept' ? theme.colors.successLight : theme.colors.errorLight,
              alignItems: 'center', justifyContent: 'center',
              alignSelf: 'center', marginBottom: 18,
            }}>
              {pendingAction === 'accept'
                ? <CheckCircle size={30} color={theme.colors.success} />
                : <XCircle size={30} color={theme.colors.error} />
              }
            </View>

            <Text style={{
              fontFamily: theme.typography.fontAccent,
              fontSize: 20, color: theme.colors.ebene,
              textAlign: 'center', marginBottom: 10,
            }}>
              {pendingAction === 'accept' ? 'Confirmer le rendez-vous ?' : 'Refuser ce rendez-vous ?'}
            </Text>
            <Text style={{ fontSize: 14, color: theme.colors.textTertiary, textAlign: 'center', lineHeight: 22, marginBottom: 24 }}>
              {pendingAction === 'accept'
                ? `${ordonnance.rdvPropose?.service} le ${ordonnance.rdvPropose?.date} à ${ordonnance.rdvPropose?.time}`
                : 'Votre pro sera notifiée et pourra vous proposer une autre date.'}
            </Text>

            <View style={{ flexDirection: 'row', gap: 12 }}>
              <TouchableOpacity
                onPress={() => setShowConfirmModal(false)}
                style={{
                  flex: 1, paddingVertical: 13,
                  borderRadius: theme.radius.pill,
                  backgroundColor: theme.colors.ivoire,
                  alignItems: 'center',
                }}
              >
                <Text style={{ fontSize: 14, fontWeight: 'bold', color: theme.colors.textSecondary }}>Annuler</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={confirmAction}
                style={{
                  flex: 2, paddingVertical: 13,
                  borderRadius: theme.radius.pill,
                  backgroundColor: pendingAction === 'accept' ? theme.colors.success : theme.colors.error,
                  alignItems: 'center',
                }}
              >
                <Text style={{ fontSize: 14, fontWeight: 'bold', color: '#FFFFFF' }}>
                  {pendingAction === 'accept' ? 'Oui, confirmer' : 'Oui, refuser'}
                </Text>
              </TouchableOpacity>
            </View>
          </MotiView>
        </View>
      </Modal>

    </View>
  );
}
