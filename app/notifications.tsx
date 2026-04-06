import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { 
  ChevronLeft, CheckCircle, Clock, Calendar, 
  Star, Bell, MessageCircle, Gift
} from 'lucide-react-native';
import { MotiView } from 'moti';
import * as Haptics from 'expo-haptics';

import { theme } from '@/constants/theme';
import { useAuthStore } from '@/store/auth';

interface Notification {
  id: string;
  type: 'confirmed' | 'reminder' | 'review' | 'message' | 'promo';
  title: string;
  body: string;
  time: string;
  read: boolean;
}

const NOTIFICATIONS: Notification[] = [
  {
    id: '1', type: 'confirmed',
    title: 'RDV confirmé !',
    body: 'Malik Johnson a confirmé votre rendez-vous pour Entretien racines le Sam. 17 Mai à 15:00.',
    time: 'Il y a 2h', read: false,
  },
  {
    id: '2', type: 'reminder',
    title: 'Rappel de rendez-vous',
    body: 'Votre RDV avec Chris Stylez est dans 2 jours. Pensez à préparer vos cheveux la veille.',
    time: 'Il y a 5h', read: false,
  },
  {
    id: '3', type: 'message',
    title: 'Nouveau message',
    body: 'Awa Diallo vous a envoyé un message : « Bonjour Jasmina, j\'ai bien noté votre demande pour... »',
    time: 'Hier', read: false,
  },
  {
    id: '4', type: 'review',
    title: 'Laissez un avis',
    body: 'Comment s\'est passée votre séance avec Awa Diallo ? Partagez votre expérience.',
    time: 'Il y a 3 jours', read: true,
  },
  {
    id: '5', type: 'promo',
    title: '🌿 Offre spéciale',
    body: 'Fatou Kébé propose -20% sur les soins détox cette semaine ! Profitez-en avant dimanche.',
    time: 'Il y a 4 jours', read: true,
  },
  {
    id: '6', type: 'confirmed',
    title: 'RDV terminé',
    body: 'Votre rendez-vous Départ de locks avec Awa Diallo a bien été effectué. Merci de votre confiance !',
    time: 'Il y a 1 semaine', read: true,
  },
  {
    id: '8', type: 'promo',
    title: '✨ Nouveau locticien',
    body: 'Naomi Locks Paris vient de rejoindre LockStudio ! Spécialiste micro-locks avec 245 avis positifs.',
    time: 'Il y a 2 semaines', read: true,
  },
];

const PRO_NOTIFICATIONS: Notification[] = [
  {
    id: 'p1', type: 'confirmed',
    title: 'Nouveau RDV !',
    body: 'Jasmina Duality a pris rendez-vous pour Entretien racines le Sam. 17 Mai à 15:00.',
    time: 'Il y a 1h', read: false,
  },
  {
    id: 'p2', type: 'message',
    title: 'Nouveau message',
    body: 'Marie Laurent a envoyé un message : « Bonjour, est-il possible de décaler... »',
    time: 'Il y a 3h', read: false,
  },
  {
    id: 'p3', type: 'review',
    title: 'Nouvel avis +5⭐',
    body: 'Karim Benali a laissé un avis : « Super prestation, très professionnel et à l\'écoute. »',
    time: 'Hier', read: true,
  },
  {
    id: 'p4', type: 'reminder',
    title: 'Agenda à mettre à jour',
    body: 'N\'oubliez pas de renseigner vos disponibilités pour la semaine prochaine afin de recevoir de nouvelles réservations.',
    time: 'Il y a 2 jours', read: true,
  },
];

const TYPE_CONFIG = {
  confirmed: { icon: CheckCircle, color: theme.colors.success, bg: theme.colors.successLight },
  reminder: { icon: Calendar, color: theme.colors.warning, bg: theme.colors.warningLight },
  review: { icon: Star, color: theme.colors.brunDore, bg: theme.colors.ivoire },
  message: { icon: MessageCircle, color: '#5B8DEF', bg: '#EBF2FD' },
  promo: { icon: Gift, color: theme.colors.success, bg: theme.colors.successLight },
};

export default function NotificationsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { role } = useAuthStore();
  const [notifications, setNotifications] = useState(role === 'pro' ? PRO_NOTIFICATIONS : NOTIFICATIONS);

  const markAllRead = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.backgroundWarm }}>
      {/* Header */}
      <View style={{
        paddingTop: insets.top + 8, paddingHorizontal: 16, paddingBottom: 16,
        flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
        backgroundColor: theme.colors.backgroundWarm,
      }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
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
            Notifications
          </Text>
          {unreadCount > 0 && (
            <View style={{
              marginLeft: 8, width: 22, height: 22, borderRadius: 11,
              backgroundColor: theme.colors.success,
              alignItems: 'center', justifyContent: 'center',
            }}>
              <Text style={{ fontSize: 11, fontWeight: 'bold', color: '#FFF' }}>{unreadCount}</Text>
            </View>
          )}
        </View>

        {unreadCount > 0 && (
          <TouchableOpacity onPress={markAllRead} activeOpacity={0.7}>
            <Text style={{ fontSize: 13, fontWeight: 'bold', color: theme.colors.success }}>
              Tout marquer lu
            </Text>
          </TouchableOpacity>
        )}
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20, paddingBottom: 120 }}>
        {notifications.map((notif, index) => {
          const config = TYPE_CONFIG[notif.type];
          const IconComp = config.icon;

          return (
            <MotiView
              key={notif.id}
              from={{ opacity: 0, translateX: -10 }}
              animate={{ opacity: 1, translateX: 0 }}
              transition={{ type: 'timing', duration: 300, delay: index * 60 }}
            >
              <TouchableOpacity
                activeOpacity={0.85}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  setNotifications(prev =>
                    prev.map(n => n.id === notif.id ? { ...n, read: true } : n)
                  );
                }}
                style={{
                  flexDirection: 'row',
                  backgroundColor: notif.read ? theme.colors.surface : config.bg,
                  borderRadius: theme.radius.md,
                  padding: 16, marginBottom: 10,
                  borderWidth: 1.5,
                  borderColor: notif.read ? theme.colors.borderLight : config.color + '30',
                  borderLeftWidth: notif.read ? 1.5 : 4,
                  borderLeftColor: notif.read ? theme.colors.borderLight : config.color,
                }}
              >
                {/* Icon */}
                <View style={{
                  width: 40, height: 40, borderRadius: 20,
                  backgroundColor: notif.read ? theme.colors.ivoire : config.bg,
                  alignItems: 'center', justifyContent: 'center',
                  marginRight: 14,
                }}>
                  <IconComp size={18} color={config.color} />
                </View>

                {/* Content */}
                <View style={{ flex: 1 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
                    <Text style={{
                      fontSize: 14, fontWeight: notif.read ? '600' : 'bold',
                      color: theme.colors.ebene, flex: 1,
                    }}>
                      {notif.title}
                    </Text>
                    {!notif.read && (
                      <View style={{
                        width: 8, height: 8, borderRadius: 4,
                        backgroundColor: theme.colors.success, marginLeft: 8,
                      }} />
                    )}
                  </View>
                  <Text numberOfLines={2} style={{
                    fontSize: 13, color: theme.colors.textSecondary,
                    lineHeight: 19, marginBottom: 6,
                  }}>
                    {notif.body}
                  </Text>
                  <Text style={{ fontSize: 11, color: theme.colors.textDisabled }}>
                    {notif.time}
                  </Text>
                </View>
              </TouchableOpacity>
            </MotiView>
          );
        })}

        {notifications.length === 0 && (
          <View style={{ alignItems: 'center', marginTop: 80 }}>
            <Bell size={48} color={theme.colors.textDisabled} />
            <Text style={{ fontSize: 16, color: theme.colors.textTertiary, marginTop: 16 }}>
              Aucune notification
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
