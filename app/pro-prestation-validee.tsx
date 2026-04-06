import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  CheckCircle, ClipboardList, Euro,
  User, Scissors, ChevronRight, Home,
} from 'lucide-react-native';
import { MotiView } from 'moti';
import * as Haptics from 'expo-haptics';

import { theme } from '@/constants/theme';

export default function ProPrestationValideeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { slotId, clientName, service, prix } = useLocalSearchParams<{
    slotId: string;
    clientName: string;
    service: string;
    prix: string;
  }>();

  function goToOrdonnance() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    router.replace({
      pathname: '/locks-ordonnance-create',
      params: {
        clientId: slotId ?? '1',
        clientName: clientName ?? 'Client',
      },
    });
  }

  function goHome() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.replace('/(pro)');
  }

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.backgroundWarm }}>
      <View style={{
        flex: 1,
        paddingTop: insets.top + 20,
        paddingBottom: insets.bottom + 24,
        paddingHorizontal: 28,
        justifyContent: 'space-between',
      }}>

        {/* ── Haut : succès animé ── */}
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>

          {/* Check cercle */}
          <MotiView
            from={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 220, damping: 14 }}
            style={{ marginBottom: 28 }}
          >
            <View style={{
              width: 110, height: 110, borderRadius: 55,
              backgroundColor: theme.colors.successLight,
              alignItems: 'center', justifyContent: 'center',
            }}>
              <View style={{
                width: 80, height: 80, borderRadius: 40,
                backgroundColor: theme.colors.success,
                alignItems: 'center', justifyContent: 'center',
              }}>
                <CheckCircle size={48} color="#FFFFFF" strokeWidth={2.5} />
              </View>
            </View>
          </MotiView>

          {/* Titre */}
          <MotiView
            from={{ opacity: 0, translateY: 10 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 350, delay: 200 }}
            style={{ alignItems: 'center', marginBottom: 32 }}
          >
            <Text style={{
              fontFamily: theme.typography.fontAccent,
              fontSize: 28, color: theme.colors.ebene,
              textAlign: 'center', marginBottom: 10,
            }}>
              Prestation validée !
            </Text>
            <Text style={{
              fontSize: 15, color: theme.colors.textTertiary,
              textAlign: 'center', lineHeight: 24,
            }}>
              Le paiement a été confirmé.{'\n'}Vous pouvez maintenant créer l'ordonnance.
            </Text>
          </MotiView>

          {/* Récap prestation */}
          <MotiView
            from={{ opacity: 0, translateY: 10 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 350, delay: 350 }}
            style={{ width: '100%', marginBottom: 12 }}
          >
            <View style={{
              backgroundColor: theme.colors.ebene,
              borderRadius: theme.radius.md,
              overflow: 'hidden',
            }}>
              {[
                { icon: User, label: 'Cliente', value: clientName ?? 'Client' },
                { icon: Scissors, label: 'Prestation', value: service ?? '—' },
                { icon: Euro, label: 'Montant encaissé', value: prix ?? '—', highlight: true },
              ].map((row, i) => {
                const Icon = row.icon;
                return (
                  <View key={i} style={{
                    flexDirection: 'row', alignItems: 'center',
                    paddingHorizontal: 18, paddingVertical: 14,
                    borderBottomWidth: i < 2 ? 1 : 0,
                    borderBottomColor: 'rgba(255,255,255,0.08)',
                  }}>
                    <View style={{
                      width: 34, height: 34, borderRadius: 8,
                      backgroundColor: 'rgba(255,255,255,0.08)',
                      alignItems: 'center', justifyContent: 'center', marginRight: 14,
                    }}>
                      <Icon size={16} color={row.highlight ? theme.colors.brunDore : 'rgba(255,255,255,0.5)'} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', marginBottom: 2 }}>{row.label}</Text>
                      <Text style={{
                        fontSize: row.highlight ? 20 : 14,
                        fontWeight: row.highlight ? '800' : '600',
                        color: row.highlight ? theme.colors.brunDore : '#FFFFFF',
                        letterSpacing: row.highlight ? -0.5 : 0,
                      }}>
                        {row.value}
                      </Text>
                    </View>
                    {row.highlight && (
                      <View style={{
                        paddingHorizontal: 10, paddingVertical: 5,
                        backgroundColor: theme.colors.successLight,
                        borderRadius: theme.radius.pill,
                      }}>
                        <Text style={{ fontSize: 10, fontWeight: 'bold', color: theme.colors.success }}>
                          PAYÉ
                        </Text>
                      </View>
                    )}
                  </View>
                );
              })}
            </View>
          </MotiView>

        </View>

        {/* ── Bas : CTA ── */}
        <MotiView
          from={{ opacity: 0, translateY: 16 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 400, delay: 500 }}
          style={{ gap: 12 }}
        >
          {/* CTA principal — créer ordonnance */}
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={goToOrdonnance}
            style={{
              backgroundColor: theme.colors.success,
              borderRadius: theme.radius.pill,
              paddingVertical: 18,
              flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
              shadowColor: theme.colors.success,
              shadowOffset: { width: 0, height: 6 },
              shadowOpacity: 0.25, shadowRadius: 12, elevation: 6,
            }}
          >
            <ClipboardList size={20} color="#FFFFFF" />
            <Text style={{ color: '#FFFFFF', fontSize: 16, fontWeight: 'bold', marginLeft: 10 }}>
              Créer l'ordonnance
            </Text>
            <ChevronRight size={18} color="rgba(255,255,255,0.6)" style={{ marginLeft: 6 }} />
          </TouchableOpacity>

          {/* CTA secondaire — retour tableau de bord */}
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={goHome}
            style={{
              borderRadius: theme.radius.pill,
              paddingVertical: 16,
              flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
              backgroundColor: theme.colors.ivoire,
              borderWidth: 1.5, borderColor: theme.colors.borderLight,
            }}
          >
            <Home size={18} color={theme.colors.textSecondary} />
            <Text style={{ color: theme.colors.textSecondary, fontSize: 15, fontWeight: '600', marginLeft: 10 }}>
              Terminer sans ordonnance
            </Text>
          </TouchableOpacity>
        </MotiView>

      </View>
    </View>
  );
}
