import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft, Plus, Clock, Euro, Edit3, Trash2, Eye, EyeOff } from 'lucide-react-native';
import { MotiView } from 'moti';
import * as Haptics from 'expo-haptics';

import { theme } from '@/constants/theme';

const MY_SERVICES = [
  {
    id: '1', name: 'Départ de locks classique', category: 'Départ de locks',
    price: 120, priceMax: 250, duration: '4h — 8h', active: true,
    includes: ['Diagnostic capillaire', 'Sectionnement', 'Formation crochet', 'Conseils entretien'],
    bookings: 34,
  },
  {
    id: '2', name: 'Entretien racines', category: 'Entretien',
    price: 50, priceMax: 80, duration: '1h30 — 2h30', active: true,
    includes: ['Retightening complet', 'Nettoyage résidus', 'Hydratation'],
    bookings: 87,
  },
  {
    id: '3', name: 'Soin détox complet', category: 'Soin détox',
    price: 45, priceMax: 70, duration: '1h — 1h30', active: true,
    includes: ['Bain bicarbonate', 'Rinçage herbes', 'Massage crânien', 'Huile bio'],
    bookings: 42,
  },
  {
    id: '4', name: 'Coloration locks', category: 'Coloration',
    price: 60, priceMax: 150, duration: '2h — 3h', active: true,
    includes: ['Test de mèche', 'Coloration sans ammoniaque', 'Soin post-coloration'],
    bookings: 28,
  },
  {
    id: '5', name: 'Réparation de locks', category: 'Réparation',
    price: 30, priceMax: null, duration: 'À partir de 45min', active: false,
    includes: ['Diagnostic casse', 'Réparation interlocking', 'Renforcement'],
    bookings: 15,
  },
  {
    id: '6', name: 'Micro locks premium', category: 'Micro locks',
    price: 200, priceMax: 400, duration: '8h — 16h', active: true,
    includes: ['Consultation pré-installation', 'Installation complète', 'Kit entretien offert', 'Suivi 1 mois'],
    bookings: 12,
  },
];

export default function MyServicesScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.backgroundWarm }}>
      {/* Header */}
      <View style={{
        paddingTop: insets.top + 8, paddingHorizontal: 16, paddingBottom: 16,
        flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={{
              width: 40, height: 40, borderRadius: 20,
              backgroundColor: theme.colors.surface,
              alignItems: 'center', justifyContent: 'center',
              borderWidth: 1, borderColor: theme.colors.borderLight,
            }}
          >
            <ChevronLeft size={22} color={theme.colors.ebene} />
          </TouchableOpacity>
          <Text style={{ fontFamily: theme.typography.fontDisplay, fontSize: 18, color: theme.colors.ebene, marginLeft: 14 }}>
            Mes services
          </Text>
        </View>
        <TouchableOpacity
          onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); router.push('/create-service'); }}
          style={{
            width: 40, height: 40, borderRadius: 20,
            backgroundColor: theme.colors.success,
            alignItems: 'center', justifyContent: 'center',
          }}
        >
          <Plus size={20} color="#FFFFFF" strokeWidth={2.5} />
        </TouchableOpacity>
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 120 }}>

        {/* Stats bar */}
        <View style={{
          backgroundColor: theme.colors.ebene,
          borderRadius: theme.radius.md,
          padding: 16, marginBottom: 20,
          flexDirection: 'row', justifyContent: 'space-around',
        }}>
          {[
            { label: 'Services actifs', value: MY_SERVICES.filter(s => s.active).length.toString() },
            { label: 'Total réservations', value: MY_SERVICES.reduce((a, s) => a + s.bookings, 0).toString() },
          ].map((stat) => (
            <View key={stat.label} style={{ alignItems: 'center' }}>
              <Text style={{ fontSize: 22, fontWeight: '800', color: '#FFFFFF' }}>{stat.value}</Text>
              <Text style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Service Cards */}
        {MY_SERVICES.map((service, i) => (
          <MotiView
            key={service.id}
            from={{ opacity: 0, translateY: 10 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 300, delay: i * 60 }}
          >
            <View style={{
              backgroundColor: theme.colors.surface,
              borderRadius: theme.radius.md,
              borderWidth: 1.5, borderColor: theme.colors.borderLight,
              overflow: 'hidden', marginBottom: 12,
              opacity: service.active ? 1 : 0.6,
            }}>
              {/* Header */}
              <View style={{ padding: 16, paddingBottom: 12 }}>
                <View style={{ flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                  <View style={{ flex: 1, marginRight: 12 }}>
                    <Text style={{ fontFamily: theme.typography.fontDisplay, fontSize: 16, color: theme.colors.ebene, marginBottom: 4 }}>
                      {service.name}
                    </Text>
                    <View style={{
                      alignSelf: 'flex-start',
                      backgroundColor: theme.colors.ivoire,
                      paddingHorizontal: 8, paddingVertical: 3,
                      borderRadius: theme.radius.sm,
                    }}>
                      <Text style={{ fontSize: 11, fontWeight: 'bold', color: theme.colors.brunDore }}>{service.category}</Text>
                    </View>
                  </View>
                  <View style={{
                    flexDirection: 'row', alignItems: 'center',
                    backgroundColor: service.active ? theme.colors.successLight : theme.colors.ivoire,
                    paddingHorizontal: 8, paddingVertical: 4,
                    borderRadius: theme.radius.pill,
                  }}>
                    {service.active ? <Eye size={12} color={theme.colors.success} /> : <EyeOff size={12} color={theme.colors.textTertiary} />}
                    <Text style={{
                      fontSize: 11, fontWeight: 'bold', marginLeft: 4,
                      color: service.active ? theme.colors.success : theme.colors.textTertiary,
                    }}>
                      {service.active ? 'Actif' : 'Inactif'}
                    </Text>
                  </View>
                </View>

                {/* Meta row */}
                <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 12 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', marginRight: 16 }}>
                    <Euro size={13} color={theme.colors.textTertiary} />
                    <Text style={{ fontSize: 13, fontWeight: '600', color: theme.colors.ebene, marginLeft: 4 }}>
                      {service.price}€{service.priceMax ? ` — ${service.priceMax}€` : '/lock'}
                    </Text>
                  </View>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Clock size={13} color={theme.colors.textTertiary} />
                    <Text style={{ fontSize: 13, color: theme.colors.textTertiary, marginLeft: 4 }}>{service.duration}</Text>
                  </View>
                </View>

                {/* Includes preview */}
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 10, gap: 4 }}>
                  {service.includes.slice(0, 3).map((inc) => (
                    <View key={inc} style={{
                      backgroundColor: theme.colors.backgroundWarm,
                      paddingHorizontal: 8, paddingVertical: 3,
                      borderRadius: theme.radius.sm,
                    }}>
                      <Text style={{ fontSize: 11, color: theme.colors.textSecondary }}>✓ {inc}</Text>
                    </View>
                  ))}
                  {service.includes.length > 3 && (
                    <View style={{
                      backgroundColor: theme.colors.backgroundWarm,
                      paddingHorizontal: 8, paddingVertical: 3,
                      borderRadius: theme.radius.sm,
                    }}>
                      <Text style={{ fontSize: 11, color: theme.colors.textTertiary }}>+{service.includes.length - 3}</Text>
                    </View>
                  )}
                </View>
              </View>

              {/* Footer */}
              <View style={{
                flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
                paddingHorizontal: 16, paddingVertical: 12,
                backgroundColor: theme.colors.ivoire,
                borderTopWidth: 1, borderTopColor: theme.colors.borderLight,
              }}>
                <Text style={{ fontSize: 12, color: theme.colors.textTertiary }}>
                  {service.bookings} réservations
                </Text>
                <View style={{ flexDirection: 'row', gap: 8 }}>
                  <TouchableOpacity
                    onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
                    style={{
                      width: 32, height: 32, borderRadius: 16,
                      backgroundColor: theme.colors.surface,
                      alignItems: 'center', justifyContent: 'center',
                      borderWidth: 1, borderColor: theme.colors.borderLight,
                    }}
                  >
                    <Edit3 size={14} color={theme.colors.brunDore} />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
                    style={{
                      width: 32, height: 32, borderRadius: 16,
                      backgroundColor: theme.colors.errorLight,
                      alignItems: 'center', justifyContent: 'center',
                    }}
                  >
                    <Trash2 size={14} color={theme.colors.error} />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </MotiView>
        ))}

      </ScrollView>
    </View>
  );
}
