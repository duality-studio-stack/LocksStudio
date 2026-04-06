import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Clock, MapPin, CheckCircle, PartyPopper } from 'lucide-react-native';
import { MotiView } from 'moti';
import * as Haptics from 'expo-haptics';

import { theme } from '@/constants/theme';

const getServiceName = (id: string) => {
  if (id === '1') return 'Départ de locks classique';
  if (id === '2') return 'Entretien racines';
  if (id === '3') return 'Soin détox complet';
  return 'Prestation personnalisée';
};

const getServicePrice = (id: string) => {
  if (id === '1') return '120€';
  if (id === '2') return '60€';
  if (id === '3') return '45€';
  return '30€';
};

export default function ConfirmBookingScreen() {
  const { id, service, date, time } = useLocalSearchParams();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  
  const [isConfirmed, setIsConfirmed] = React.useState(false);

  const handleConfirm = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setIsConfirmed(true);
  };

  const handleBackHome = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.replace('/');
  };

  if (isConfirmed) {
    return (
      <View style={{ flex: 1, backgroundColor: theme.colors.surface, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 32 }}>
        {/* Success Animation */}
        <MotiView
          from={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', damping: 8, stiffness: 120, delay: 100 }}
        >
          <CheckCircle size={90} color={theme.colors.success} strokeWidth={1.5} />
        </MotiView>

        <MotiView
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 400, delay: 400 }}
        >
          <Text style={{ fontFamily: theme.typography.fontAccent, fontSize: 28, color: theme.colors.ebene, marginTop: 24, marginBottom: 8, textAlign: 'center' }}>
            Demande envoyée !
          </Text>
          <Text style={{ fontSize: 15, color: theme.colors.textSecondary, textAlign: 'center', lineHeight: 24, marginBottom: 40 }}>
            Votre demande de rendez-vous avec Malik a bien été transmise. Vous recevrez une notification dès sa validation.
          </Text>
        </MotiView>

        <MotiView
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 400, delay: 700 }}
          style={{ width: '100%' }}
        >
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={handleBackHome}
            style={{
              backgroundColor: theme.colors.ebene,
              paddingVertical: 18,
              borderRadius: theme.radius.pill,
              alignItems: 'center',
            }}
          >
            <Text style={{ color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' }}>Retour à l'accueil</Text>
          </TouchableOpacity>
        </MotiView>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.backgroundWarm }}>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20, paddingBottom: 140 }}>
        
        <Text style={{ fontFamily: theme.typography.fontDisplay, fontSize: 20, color: theme.colors.ebene, marginBottom: 24 }}>
          Récapitulatif
        </Text>

        {/* Summary Card */}
        <View style={{
          backgroundColor: theme.colors.surface,
          padding: 20, borderRadius: theme.radius.md,
          borderWidth: 1.5, borderColor: theme.colors.borderLight,
          marginBottom: 24,
        }}>
          <Text style={{ fontSize: 18, fontWeight: 'bold', color: theme.colors.ebene, marginBottom: 4 }}>
            {service ? getServiceName(service as string) : 'Prestation'}
          </Text>
          <Text style={{ fontSize: 14, color: theme.colors.textSecondary, marginBottom: 16 }}>
            Avec Malik Johnson
          </Text>

          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
            <Clock size={16} color={theme.colors.textTertiary} />
            <Text style={{ fontSize: 14, fontWeight: '600', color: theme.colors.ebene, marginLeft: 8 }}>
              Samedi {date}/09 à {time}
            </Text>
          </View>

          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 16 }}>
            <MapPin size={16} color={theme.colors.textTertiary} />
            <Text style={{ fontSize: 14, color: theme.colors.textSecondary, marginLeft: 8 }}>
              Lyon 3e (adresse professionnelle)
            </Text>
          </View>

          <View style={{
            borderTopWidth: 1, borderTopColor: theme.colors.borderLight,
            paddingTop: 16, flexDirection: 'row', justifyContent: 'space-between',
          }}>
            <Text style={{ fontSize: 16, fontWeight: '600', color: theme.colors.textSecondary }}>Total estimé</Text>
            <Text style={{ fontSize: 18, fontWeight: 'bold', color: theme.colors.brunDore }}>
              {service ? getServicePrice(service as string) : '—'}
            </Text>
          </View>
        </View>

        {/* Payment Info */}
        <View style={{
          backgroundColor: theme.colors.ivoire,
          padding: 16, borderRadius: theme.radius.md,
          borderWidth: 1, borderColor: theme.colors.borderLight,
        }}>
          <Text style={{ fontSize: 14, fontWeight: 'bold', color: theme.colors.brunChaud, marginBottom: 6 }}>
            Règlement sur place
          </Text>
          <Text style={{ fontSize: 13, color: theme.colors.textTertiary, lineHeight: 20 }}>
            Aucun paiement ne vous est demandé aujourd'hui. Le règlement s'effectuera directement avec le professionnel après la prestation.
          </Text>
        </View>
      </ScrollView>

      {/* ===== FLOATING CTA ===== */}
      <View style={{
        position: 'absolute',
        bottom: 0, left: 0, right: 0,
        paddingHorizontal: 20,
        paddingTop: 16,
        paddingBottom: insets.bottom > 0 ? insets.bottom + 8 : 24,
        backgroundColor: theme.colors.surface,
        borderTopWidth: 1,
        borderTopColor: theme.colors.borderLight,
      }}>
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={handleConfirm}
          style={{
            backgroundColor: theme.colors.success,
            paddingVertical: 18,
            borderRadius: theme.radius.pill,
            alignItems: 'center',
          }}
        >
          <Text style={{ color: '#FFFFFF', fontSize: 16, fontWeight: 'bold', letterSpacing: 0.5 }}>
            ✓  Confirmer le RDV
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
