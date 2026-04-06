import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { CheckCircle2, Circle } from 'lucide-react-native';
import { MotiView } from 'moti';
import * as Haptics from 'expo-haptics';

import { theme } from '@/constants/theme';

const SERVICES = [
  { id: '1', name: 'Départ de locks classique', duration: '4h - 6h', price: 120, info: 'Technique au peigne ou crochet selon le cheveu.' },
  { id: '2', name: 'Entretien racines', duration: '1h30 - 2h', price: 60, info: 'Reprise des repousses au crochet.' },
  { id: '3', name: 'Soin détox complet', duration: '1h', price: 45, info: 'Bain au bicarbonate, vinaigre de cidre et huiles.' },
  { id: '4', name: 'Réparation de locks cassées', duration: 'À partir de 1h', price: 30, info: 'Tarif par lock réparée.' },
];

export default function SelectServiceScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);

  const handleSelect = (serviceId: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedServiceId(serviceId);
  };

  const handleNext = () => {
    if (selectedServiceId) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      router.push(`/booking/${id}/calendar?service=${selectedServiceId}`);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.backgroundWarm }}>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20, paddingBottom: 140 }}>
        <Text style={{ fontSize: 15, color: theme.colors.textSecondary, marginBottom: 24, lineHeight: 22 }}>
          Sélectionnez la prestation dont vous avez besoin. La durée affichée est estimative.
        </Text>

        {SERVICES.map((s) => {
          const isSelected = selectedServiceId === s.id;
          return (
            <MotiView
              key={s.id}
              animate={{ scale: isSelected ? 1.02 : 1 }}
              transition={{ type: 'spring', damping: 15, stiffness: 200 }}
            >
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => handleSelect(s.id)}
                style={{
                  marginBottom: 16,
                  padding: 18,
                  borderRadius: theme.radius.md,
                  borderWidth: 1.5,
                  borderColor: isSelected ? theme.colors.brunDore : theme.colors.borderLight,
                  backgroundColor: isSelected ? theme.colors.ivoire : theme.colors.surface,
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                }}
              >
                <View style={{ flex: 1, paddingRight: 16 }}>
                  <Text style={{ fontFamily: theme.typography.fontDisplay, fontSize: 16, color: theme.colors.ebene, marginBottom: 4 }}>
                    {s.name}
                  </Text>
                  <Text style={{ fontSize: 13, color: theme.colors.textTertiary, marginBottom: 12 }}>{s.info}</Text>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Text style={{ fontSize: 15, fontWeight: 'bold', color: theme.colors.brunChaud, marginRight: 12 }}>{s.price}€</Text>
                    <Text style={{ fontSize: 13, fontWeight: '600', color: theme.colors.textSecondary }}>{s.duration}</Text>
                  </View>
                </View>

                <MotiView
                  animate={{ scale: isSelected ? 1.15 : 1 }}
                  transition={{ type: 'spring', damping: 8, stiffness: 300 }}
                  style={{ marginTop: 4 }}
                >
                  {isSelected ? (
                    <CheckCircle2 size={26} color={theme.colors.success} fill={theme.colors.successLight} />
                  ) : (
                    <Circle size={26} color={theme.colors.borderMedium} />
                  )}
                </MotiView>
              </TouchableOpacity>
            </MotiView>
          );
        })}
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
          onPress={handleNext}
          disabled={!selectedServiceId}
          style={{
            backgroundColor: selectedServiceId ? theme.colors.brunDore : theme.colors.beigeChaud,
            paddingVertical: 18,
            borderRadius: theme.radius.pill,
            alignItems: 'center',
            opacity: selectedServiceId ? 1 : 0.5,
          }}
        >
          <Text style={{ color: '#FFFFFF', fontSize: 16, fontWeight: 'bold', letterSpacing: 0.5 }}>
            Continuer
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
