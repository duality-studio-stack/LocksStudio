import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { 
  ChevronRight, Settings, Bell, Star, Camera, 
  LogOut, Crown, TrendingUp, Edit3, Eye, Scissors
} from 'lucide-react-native';
import { MotiView } from 'moti';
import * as Haptics from 'expo-haptics';

import { theme } from '@/constants/theme';
import { useAuthStore } from '@/store/auth';

const MENU_ITEMS = [
  { id: 'edit', icon: Edit3, label: 'Modifier mon profil', subtitle: 'Bio, photos, tarifs', route: '/edit-pro-profile' },
  { id: 'services', icon: Scissors, label: 'Mes services', subtitle: 'Gérer vos prestations', route: '/my-services' },
  { id: 'notifications', icon: Bell, label: 'Notifications', subtitle: '2 nouvelles', route: '/notifications' },
  { id: 'settings', icon: Settings, label: 'Paramètres', subtitle: 'Compte, paiements', route: '/settings' },
];

export default function ProProfileScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    Alert.alert(
      'Se déconnecter',
      'Êtes-vous sûr de vouloir vous déconnecter ?',
      [
        { text: 'Annuler', style: 'cancel' },
        { text: 'Déconnexion', style: 'destructive', onPress: () => {
          logout();
          router.replace('/login');
        }},
      ]
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.backgroundWarm }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 120, paddingTop: insets.top + 16 }}
      >
        {/* Header */}
        <View style={{ paddingHorizontal: 20, marginBottom: 28 }}>
          <Text style={{ fontFamily: theme.typography.fontAccent, fontSize: 28, color: theme.colors.ebene }}>
            Mon Profil Pro
          </Text>
        </View>

        {/* Pro Avatar Card */}
        <MotiView
          from={{ opacity: 0, translateY: 15 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 400 }}
        >
          <View style={{
            marginHorizontal: 20, marginBottom: 20,
            backgroundColor: theme.colors.ebene,
            borderRadius: theme.radius.md,
            padding: 24, overflow: 'hidden',
          }}>
            <View style={{
              position: 'absolute', top: -30, right: -30, width: 160, height: 160,
              borderRadius: 80, backgroundColor: theme.colors.success, opacity: 0.06,
            }} />
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Image
                source={{ uri: user?.avatar || 'https://images.unsplash.com/photo-1611432579699-484f7990b127?w=200&h=200&fit=crop&crop=face' }}
                style={{ width: 72, height: 72, borderRadius: 36, borderWidth: 2, borderColor: theme.colors.success }}
              />
              <View style={{ marginLeft: 16, flex: 1 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
                  <Text style={{ fontFamily: theme.typography.fontDisplay, fontSize: 20, color: '#FFFFFF', marginRight: 6 }}>
                    {user?.name ?? 'Pro'}
                  </Text>
                  <Crown size={14} color={theme.colors.brunDore} fill={theme.colors.brunDore} />
                </View>
                <Text style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>
                  {user?.email ?? 'pro@lockstudio.io'}
                </Text>
                <View style={{
                  flexDirection: 'row', alignItems: 'center', marginTop: 8,
                  backgroundColor: 'rgba(107,127,94,0.2)',
                  paddingHorizontal: 10, paddingVertical: 4,
                  borderRadius: theme.radius.pill, alignSelf: 'flex-start',
                }}>
                  <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: theme.colors.success, marginRight: 6 }} />
                  <Text style={{ fontSize: 11, fontWeight: 'bold', color: theme.colors.success }}>
                    Profil vérifié
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </MotiView>

        {/* Pro Stats */}
        <MotiView
          from={{ opacity: 0, translateY: 15 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 400, delay: 150 }}
        >
          <View style={{
            marginHorizontal: 20, marginBottom: 28,
            backgroundColor: theme.colors.surface,
            borderRadius: theme.radius.md,
            padding: 20,
            borderWidth: 1, borderColor: theme.colors.borderLight,
          }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 18 }}>
              <TrendingUp size={16} color={theme.colors.success} />
              <Text style={{ fontSize: 13, fontWeight: 'bold', color: theme.colors.success, marginLeft: 6 }}>
                Vos performances
              </Text>
            </View>
            <View style={{ flexDirection: 'row' }}>
              {[
                { label: 'Clients\nactifs', value: '18' },
                { label: 'Note\nmoyenne', value: '4.9' },
                { label: 'Revenus\nce mois', value: '2,3k€' },
              ].map((stat, index) => (
                <View key={stat.label} style={{
                  flex: 1, alignItems: 'center',
                  borderRightWidth: index < 2 ? 1 : 0,
                  borderRightColor: theme.colors.borderLight,
                }}>
                  <Text style={{ fontSize: 24, fontWeight: '800', color: theme.colors.ebene, letterSpacing: -1 }}>
                    {stat.value}
                  </Text>
                  <Text style={{ fontSize: 11, color: theme.colors.textTertiary, textAlign: 'center', marginTop: 4, lineHeight: 15 }}>
                    {stat.label}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        </MotiView>

        {/* Menu */}
        <MotiView
          from={{ opacity: 0, translateY: 15 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 400, delay: 300 }}
        >
          <View style={{
            marginHorizontal: 20,
            backgroundColor: theme.colors.surface,
            borderRadius: theme.radius.md,
            borderWidth: 1.5, borderColor: theme.colors.borderLight,
            overflow: 'hidden',
          }}>
            {MENU_ITEMS.map((item, index) => (
              <TouchableOpacity
                key={item.id}
                activeOpacity={0.7}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  if (item.route) router.push(item.route as any);
                }}
                style={{
                  flexDirection: 'row', alignItems: 'center',
                  paddingVertical: 16, paddingHorizontal: 20,
                  borderBottomWidth: index < MENU_ITEMS.length - 1 ? 1 : 0,
                  borderBottomColor: theme.colors.borderLight,
                }}
              >
                <View style={{
                  width: 40, height: 40, borderRadius: 10,
                  backgroundColor: theme.colors.ivoire,
                  alignItems: 'center', justifyContent: 'center',
                }}>
                  <item.icon size={20} color={theme.colors.brunDore} />
                </View>
                <View style={{ flex: 1, marginLeft: 14 }}>
                  <Text style={{ fontSize: 15, fontWeight: '600', color: theme.colors.ebene }}>{item.label}</Text>
                  <Text style={{ fontSize: 12, color: theme.colors.textTertiary, marginTop: 2 }}>{item.subtitle}</Text>
                </View>
                <ChevronRight size={18} color={theme.colors.textDisabled} />
              </TouchableOpacity>
            ))}
          </View>
        </MotiView>

        {/* Logout */}
        <MotiView
          from={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ type: 'timing', duration: 400, delay: 500 }}
        >
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={handleLogout}
            style={{
              marginHorizontal: 20, marginTop: 24,
              flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
              paddingVertical: 16,
              backgroundColor: theme.colors.errorLight,
              borderRadius: theme.radius.pill,
              borderWidth: 1, borderColor: theme.colors.error,
            }}
          >
            <LogOut size={18} color={theme.colors.error} />
            <Text style={{ fontSize: 15, fontWeight: 'bold', color: theme.colors.error, marginLeft: 8 }}>
              Se déconnecter
            </Text>
          </TouchableOpacity>
        </MotiView>

        <Text style={{ textAlign: 'center', fontSize: 12, color: theme.colors.textDisabled, marginTop: 24 }}>
          LockStudio Pro v1.0.0
        </Text>
      </ScrollView>
    </View>
  );
}
