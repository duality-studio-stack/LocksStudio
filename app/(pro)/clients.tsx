import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Search, Phone, MessageCircle, Star, Plus } from 'lucide-react-native';
import { MotiView } from 'moti';
import * as Haptics from 'expo-haptics';

import { theme } from '@/constants/theme';

const CLIENTS = [
  { id: '1', name: 'Jasmina Duality', visits: 12, lastVisit: 'Il y a 3 jours', rating: 5, avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&h=100&fit=crop&crop=face', phone: '+33 6 12 34 56 78' },
  { id: '2', name: 'Marie Laurent', visits: 8, lastVisit: 'Il y a 1 semaine', rating: 5, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face', phone: '+33 6 98 76 54 32' },
  { id: '3', name: 'Karim Benali', visits: 5, lastVisit: 'Il y a 2 semaines', rating: 4, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face', phone: '+33 6 11 22 33 44' },
  { id: '4', name: 'Sophie Traoré', visits: 3, lastVisit: 'Il y a 1 mois', rating: 5, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face', phone: '+33 6 55 66 77 88' },
  { id: '5', name: 'David Koné', visits: 2, lastVisit: 'Il y a 2 mois', rating: 4, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face', phone: '+33 6 99 88 77 66' },
  { id: '6', name: 'Léa Martin', visits: 1, lastVisit: 'Il y a 3 mois', rating: 5, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face', phone: '+33 6 44 33 22 11' },
];

export default function ClientsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.backgroundWarm }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 120, paddingTop: insets.top + 16 }}
      >
        {/* Header */}
        <View style={{ paddingHorizontal: 20, marginBottom: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View>
            <Text style={{ fontFamily: theme.typography.fontAccent, fontSize: 28, color: theme.colors.ebene }}>
              Mes Clients
            </Text>
            <Text style={{ fontSize: 14, color: theme.colors.textTertiary, marginTop: 4 }}>
              {CLIENTS.length} clients au total
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); router.push('/create-client'); }}
            style={{
              width: 44, height: 44, borderRadius: 22,
              backgroundColor: theme.colors.success,
              alignItems: 'center', justifyContent: 'center',
            }}
          >
            <Plus size={22} color="#FFFFFF" strokeWidth={2.5} />
          </TouchableOpacity>
        </View>

        {/* Clients List */}
        <View style={{ paddingHorizontal: 20 }}>
          {CLIENTS.map((client, i) => (
            <MotiView
              key={client.id}
              from={{ opacity: 0, translateY: 8 }}
              animate={{ opacity: 1, translateY: 0 }}
              transition={{ type: 'timing', duration: 300, delay: i * 60 }}
            >
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); router.push(`/client/${client.id}` as any); }}
                style={{
                backgroundColor: theme.colors.surface,
                borderRadius: theme.radius.md,
                borderWidth: 1.5, borderColor: theme.colors.borderLight,
                padding: 16, marginBottom: 10,
              }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Image
                    source={{ uri: client.avatar }}
                    style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: theme.colors.creme }}
                  />
                  <View style={{ flex: 1, marginLeft: 14 }}>
                    <Text style={{ fontSize: 15, fontWeight: 'bold', color: theme.colors.ebene }}>{client.name}</Text>
                    <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
                      <Text style={{ fontSize: 12, color: theme.colors.textTertiary }}>
                        {client.visits} visites
                      </Text>
                      <View style={{ width: 3, height: 3, borderRadius: 1.5, backgroundColor: theme.colors.borderMedium, marginHorizontal: 8 }} />
                      <Text style={{ fontSize: 12, color: theme.colors.textTertiary }}>
                        {client.lastVisit}
                      </Text>
                    </View>
                  </View>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    {Array.from({ length: client.rating }).map((_, j) => (
                      <Star key={j} size={12} color="#C49A3C" fill="#C49A3C" style={{ marginLeft: 1 }} />
                    ))}
                  </View>
                </View>

                {/* Action buttons */}
                <View style={{ flexDirection: 'row', marginTop: 12, gap: 8 }}>
                  <TouchableOpacity
                    onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
                    style={{
                      flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
                      paddingVertical: 10,
                      backgroundColor: theme.colors.ivoire,
                      borderRadius: theme.radius.pill,
                    }}
                  >
                    <MessageCircle size={14} color={theme.colors.brunDore} />
                    <Text style={{ fontSize: 12, fontWeight: '600', color: theme.colors.brunDore, marginLeft: 6 }}>Message</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
                    style={{
                      flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
                      paddingVertical: 10,
                      backgroundColor: theme.colors.successLight,
                      borderRadius: theme.radius.pill,
                    }}
                  >
                    <Phone size={14} color={theme.colors.success} />
                    <Text style={{ fontSize: 12, fontWeight: '600', color: theme.colors.success, marginLeft: 6 }}>Appeler</Text>
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            </MotiView>
          ))}
        </View>

      </ScrollView>
    </View>
  );
}
