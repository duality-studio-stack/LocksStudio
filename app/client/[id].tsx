import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  ChevronLeft, Phone, MessageCircle, Star, Edit3,
  Calendar, FileText, Check, ClipboardList
} from 'lucide-react-native';
import { MotiView } from 'moti';
import * as Haptics from 'expo-haptics';

import { theme } from '@/constants/theme';

// Mock data getter
const getClient = (id: string) => {
  return {
    id,
    name: 'Jasmina Duality',
    visits: 12,
    lastVisit: 'Il y a 3 jours',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&h=200&fit=crop&crop=face',
    phone: '+33 6 12 34 56 78',
    email: 'jasmina.duality@example.com',
    location: 'Paris 11e',
    totalSpent: '1 450€',
    notes: 'Cheveux très denses (type 4C). Sensible du cuir chevelu lors du retightening. Toujours proposer le soin détox tous les 3 mois.',
    upcomingAppointments: [
      { id: '1', date: 'Sam. 17 Mai', time: '15:00', service: 'Entretien racines', price: '60€' }
    ],
    pastAppointments: [
      { id: '2', date: 'Lun. 12 Avr', time: '14:00', service: 'Soin détox complet', price: '55€' },
      { id: '3', date: 'Ven. 05 Mar', time: '10:00', service: 'Entretien racines', price: '60€' }
    ]
  };
};

export default function ClientDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  
  const client = getClient(id || '1');

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.backgroundWarm }}>
      {/* Header */}
      <View style={{
        paddingTop: insets.top + 8, paddingHorizontal: 16, paddingBottom: 16,
        flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
      }}>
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
        <Text style={{ fontFamily: theme.typography.fontDisplay, fontSize: 18, color: theme.colors.ebene }}>
          Fiche Client
        </Text>
        <TouchableOpacity
          onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
          style={{
            width: 40, height: 40, borderRadius: 20,
            backgroundColor: theme.colors.surface,
            alignItems: 'center', justifyContent: 'center',
            borderWidth: 1, borderColor: theme.colors.borderLight,
          }}
        >
          <Edit3 size={18} color={theme.colors.brunDore} />
        </TouchableOpacity>
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 120 }}>
        
        {/* User Card */}
        <MotiView
          from={{ opacity: 0, translateY: 10 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 350 }}
          style={{ alignItems: 'center', marginTop: 10, paddingHorizontal: 20 }}
        >
          <Image
            source={{ uri: client.avatar }}
            style={{ width: 100, height: 100, borderRadius: 50, borderWidth: 3, borderColor: theme.colors.successLight, marginBottom: 16 }}
          />
          <Text style={{ fontFamily: theme.typography.fontAccent, fontSize: 26, color: theme.colors.ebene, marginBottom: 6 }}>
            {client.name}
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 16 }}>
            {Array.from({ length: client.rating }).map((_, j) => (
              <Star key={j} size={14} color="#C49A3C" fill="#C49A3C" style={{ marginHorizontal: 2 }} />
            ))}
          </View>
          
          <View style={{ flexDirection: 'row', gap: 12, width: '100%' }}>
            <TouchableOpacity
              onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
              style={{
                flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
                paddingVertical: 14, backgroundColor: theme.colors.successLight,
                borderRadius: theme.radius.pill,
              }}
            >
              <Phone size={18} color={theme.colors.success} />
              <Text style={{ fontSize: 15, fontWeight: 'bold', color: theme.colors.success, marginLeft: 8 }}>Appeler</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
              style={{
                flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
                paddingVertical: 14, backgroundColor: theme.colors.ivoire,
                borderRadius: theme.radius.pill,
              }}
            >
              <MessageCircle size={18} color={theme.colors.brunDore} />
              <Text style={{ fontSize: 15, fontWeight: 'bold', color: theme.colors.brunDore, marginLeft: 8 }}>Message</Text>
            </TouchableOpacity>
          </View>

          {/* Bouton ordonnance */}
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
              router.push({ pathname: '/locks-ordonnance-create', params: { clientId: client.id, clientName: client.name } });
            }}
            style={{
              flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
              width: '100%', marginTop: 12,
              paddingVertical: 14,
              backgroundColor: theme.colors.ebene,
              borderRadius: theme.radius.pill,
            }}
          >
            <ClipboardList size={18} color="#FFFFFF" />
            <Text style={{ fontSize: 15, fontWeight: 'bold', color: '#FFFFFF', marginLeft: 10 }}>
              Créer une ordonnance
            </Text>
          </TouchableOpacity>
        </MotiView>

        {/* Stats Grid */}
        <MotiView
          from={{ opacity: 0, translateY: 10 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 350, delay: 100 }}
          style={{ paddingHorizontal: 20, marginTop: 32 }}
        >
          <View style={{
            flexDirection: 'row',
            backgroundColor: theme.colors.ebene,
            borderRadius: theme.radius.md,
            paddingVertical: 20, paddingHorizontal: 10,
          }}>
            {[
              { label: 'Visites', value: client.visits },
              { label: 'Dernière', value: client.lastVisit.replace('Il y a ', '') },
              { label: 'Dépenses', value: client.totalSpent },
            ].map((stat, i) => (
              <View key={stat.label} style={{
                flex: 1, alignItems: 'center',
                borderRightWidth: i < 2 ? 1 : 0, borderRightColor: 'rgba(255,255,255,0.1)'
              }}>
                <Text style={{ fontSize: 20, fontWeight: '800', color: '#FFFFFF', marginBottom: 4 }}>{stat.value}</Text>
                <Text style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>{stat.label}</Text>
              </View>
            ))}
          </View>
        </MotiView>

        {/* Notes privées */}
        <MotiView
          from={{ opacity: 0, translateY: 10 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 350, delay: 200 }}
          style={{ paddingHorizontal: 20, marginTop: 24 }}
        >
          <View style={{
            flexDirection: 'row', alignItems: 'center',
            backgroundColor: theme.colors.surface,
            borderTopLeftRadius: theme.radius.md, borderTopRightRadius: theme.radius.md,
            borderWidth: 1.5, borderColor: theme.colors.borderLight, borderBottomWidth: 0,
            paddingVertical: 12, paddingHorizontal: 16,
          }}>
            <FileText size={16} color={theme.colors.success} />
            <Text style={{ fontSize: 13, fontWeight: 'bold', color: theme.colors.success, marginLeft: 8, letterSpacing: 0.5 }}>
              NOTES PRIVÉES
            </Text>
          </View>
          <View style={{
            backgroundColor: theme.colors.backgroundWarm,
            borderBottomLeftRadius: theme.radius.md, borderBottomRightRadius: theme.radius.md,
            borderWidth: 1.5, borderColor: theme.colors.borderLight,
            padding: 16,
          }}>
            <Text style={{ fontSize: 14, color: theme.colors.textSecondary, lineHeight: 22 }}>
              {client.notes}
            </Text>
          </View>
        </MotiView>

        {/* Historique RDV */}
        <MotiView
          from={{ opacity: 0, translateY: 10 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 350, delay: 300 }}
          style={{ paddingHorizontal: 20, marginTop: 32 }}
        >
          <Text style={{ fontSize: 16, fontWeight: 'bold', color: theme.colors.ebene, marginBottom: 16 }}>
            Rendez-vous
          </Text>

          {/* Upcoming */}
          {client.upcomingAppointments.map((apt) => (
             <View key={apt.id} style={{
               flexDirection: 'row', alignItems: 'center',
               backgroundColor: theme.colors.surface,
               borderRadius: theme.radius.md,
               borderWidth: 1.5, borderColor: theme.colors.borderLight,
               borderLeftWidth: 4, borderLeftColor: theme.colors.success,
               padding: 16, marginBottom: 12,
             }}>
               <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: theme.colors.successLight, alignItems: 'center', justifyContent: 'center', marginRight: 14 }}>
                 <Calendar size={20} color={theme.colors.success} />
               </View>
               <View style={{ flex: 1 }}>
                 <Text style={{ fontSize: 15, fontWeight: 'bold', color: theme.colors.ebene }}>{apt.service}</Text>
                 <Text style={{ fontSize: 13, color: theme.colors.textTertiary, marginTop: 2 }}>{apt.date} à {apt.time}</Text>
               </View>
               <View style={{ alignItems: 'flex-end' }}>
                 <Text style={{ fontSize: 14, fontWeight: 'bold', color: theme.colors.brunDore }}>{apt.price}</Text>
                 <Text style={{ fontSize: 10, fontWeight: 'bold', color: theme.colors.success, marginTop: 4 }}>À VENIR</Text>
               </View>
             </View>
          ))}

          {/* Past */}
          {client.pastAppointments.map((apt) => (
             <View key={apt.id} style={{
               flexDirection: 'row', alignItems: 'center',
               paddingVertical: 14,
               borderBottomWidth: 1, borderBottomColor: theme.colors.borderLight,
             }}>
               <View style={{
                 width: 38, height: 38, borderRadius: 8,
                 backgroundColor: theme.colors.ivoire,
                 alignItems: 'center', justifyContent: 'center', marginRight: 14,
               }}>
                 <Check size={18} color={theme.colors.textDisabled} />
               </View>
               <View style={{ flex: 1 }}>
                 <Text style={{ fontSize: 14, fontWeight: '600', color: theme.colors.ebene }}>{apt.service}</Text>
                 <Text style={{ fontSize: 12, color: theme.colors.textTertiary, marginTop: 2 }}>{apt.date}</Text>
               </View>
               <Text style={{ fontSize: 13, fontWeight: '600', color: theme.colors.textSecondary }}>{apt.price}</Text>
             </View>
          ))}
        </MotiView>
      </ScrollView>
    </View>
  );
}
