import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { MotiView } from 'moti';
import * as Haptics from 'expo-haptics';

import { theme } from '@/constants/theme';

const DATES = [
  { day: 'Lun', date: '12', available: false },
  { day: 'Mar', date: '13', available: false },
  { day: 'Mer', date: '14', available: true },
  { day: 'Jeu', date: '15', available: true },
  { day: 'Ven', date: '16', available: true },
  { day: 'Sam', date: '17', available: true },
];

const TIMES = ['10:00', '11:30', '13:30', '15:00', '16:30'];

export default function SelectTimeScreen() {
  const { id, service } = useLocalSearchParams();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const handleSelectDate = (date: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedDate(date);
    setSelectedTime(null); // reset time when date changes
  };

  const handleSelectTime = (time: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedTime(time);
  };

  const canContinue = selectedDate && selectedTime;

  const handleNext = () => {
    if (canContinue) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      router.push(`/booking/${id}/confirm?service=${service}&date=${selectedDate}&time=${selectedTime}`);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.backgroundWarm }}>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 140 }}>
        
        {/* Dates */}
        <View style={{ paddingHorizontal: 20, paddingTop: 16, marginBottom: 32 }}>
          <Text style={{ fontFamily: theme.typography.fontDisplay, fontSize: 18, color: theme.colors.ebene, marginBottom: 16 }}>
            Choisissez un jour
          </Text>
          
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {DATES.map((d) => {
              const isSelected = selectedDate === d.date;
              return (
                <MotiView
                  key={d.date}
                  animate={{ scale: isSelected ? 1.08 : 1 }}
                  transition={{ type: 'spring', damping: 12, stiffness: 200 }}
                >
                  <TouchableOpacity
                    disabled={!d.available}
                    onPress={() => handleSelectDate(d.date)}
                    style={{
                      alignItems: 'center', justifyContent: 'center',
                      padding: 14, borderRadius: theme.radius.md,
                      borderWidth: 1.5,
                      width: 68, marginRight: 12,
                      borderColor: isSelected ? theme.colors.brunDore : theme.colors.borderLight,
                      backgroundColor: isSelected ? theme.colors.brunDore : theme.colors.surface,
                      opacity: d.available ? 1 : 0.35,
                    }}
                  >
                    <Text style={{
                      fontSize: 13, fontWeight: '600', marginBottom: 4,
                      color: isSelected ? 'rgba(255,255,255,0.8)' : theme.colors.textTertiary,
                    }}>
                      {d.day}
                    </Text>
                    <Text style={{
                      fontSize: 20, fontWeight: 'bold',
                      color: isSelected ? '#FFFFFF' : theme.colors.ebene,
                    }}>
                      {d.date}
                    </Text>
                  </TouchableOpacity>
                </MotiView>
              );
            })}
          </ScrollView>
        </View>

        {/* Time slots */}
        {selectedDate && (
          <MotiView
            from={{ opacity: 0, translateY: 10 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 300 }}
            style={{ paddingHorizontal: 20 }}
          >
            <Text style={{ fontFamily: theme.typography.fontDisplay, fontSize: 18, color: theme.colors.ebene, marginBottom: 16 }}>
              Créneaux disponibles
            </Text>

            <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
              {TIMES.map((t) => {
                const isSelected = selectedTime === t;
                return (
                  <MotiView
                    key={t}
                    animate={{ scale: isSelected ? 1.05 : 1 }}
                    transition={{ type: 'spring', damping: 10, stiffness: 250 }}
                  >
                    <TouchableOpacity
                      onPress={() => handleSelectTime(t)}
                      style={{
                        alignItems: 'center', justifyContent: 'center',
                        paddingVertical: 14, paddingHorizontal: 24,
                        borderRadius: theme.radius.pill,
                        borderWidth: 1.5, marginRight: 12, marginBottom: 12,
                        borderColor: isSelected ? theme.colors.success : theme.colors.borderLight,
                        backgroundColor: isSelected ? theme.colors.successLight : theme.colors.surface,
                      }}
                    >
                      <Text style={{
                        fontSize: 15, fontWeight: 'bold',
                        color: isSelected ? theme.colors.success : theme.colors.textSecondary,
                      }}>
                        {t}
                      </Text>
                    </TouchableOpacity>
                  </MotiView>
                );
              })}
            </View>
          </MotiView>
        )}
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
          disabled={!canContinue}
          style={{
            backgroundColor: canContinue ? theme.colors.brunDore : theme.colors.beigeChaud,
            paddingVertical: 18,
            borderRadius: theme.radius.pill,
            alignItems: 'center',
            opacity: canContinue ? 1 : 0.5,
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
