import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  ChevronRight, Bell, HelpCircle, LogOut, Settings,
  Camera, Crown, TrendingUp, Calendar, Heart, ClipboardList, CreditCard,
} from 'lucide-react-native';
import { MotiView } from 'moti';
import * as Haptics from 'expo-haptics';
import * as ImagePicker from 'expo-image-picker';

import { theme } from '@/constants/theme';
import { useAuthStore } from '@/store/auth';

const DEFAULT_AVATAR = 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&h=200&fit=crop&crop=face';

const MENU_ITEMS = [
  { id: 'history', icon: Calendar, label: 'Historique des RDV', subtitle: '12 rendez-vous', route: '/(tabs)/appointments', isTab: true, badge: 0 },
  { id: 'payments', icon: CreditCard, label: 'Historique des paiements', subtitle: '355€ dépensés', route: '/payment-history', isTab: false, badge: 0 },
  { id: 'ordonnances', icon: ClipboardList, label: 'Mes Ordonnances', subtitle: '4 ordonnances reçues', route: '/locks-ordonnances', isTab: false, badge: 1 },
  { id: 'favorites', icon: Heart, label: 'Mes Favoris', subtitle: '5 locticiens sauvegardés', route: '/(tabs)/favorites', isTab: true, badge: 0 },
  { id: 'notifications', icon: Bell, label: 'Notifications', subtitle: '3 non lues', route: '/notifications', isTab: false, badge: 3 },
  { id: 'settings', icon: Settings, label: 'Paramètres du compte', subtitle: 'Email, mot de passe', route: '/settings', isTab: false, badge: 0 },
  { id: 'help', icon: HelpCircle, label: 'Aide & Support', subtitle: 'FAQ, contact', route: '/help', isTab: false, badge: 0 },
];

export default function ProfileScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [avatarUri, setAvatarUri] = useState(DEFAULT_AVATAR);

  const pickImage = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission requise', 'Autorisez l\'accès à vos photos pour changer votre avatar.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });
    if (!result.canceled && result.assets[0]) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setAvatarUri(result.assets[0].uri);
    }
  };

  const handleMenuPress = (item: typeof MENU_ITEMS[0]) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (item.route) {
      if (item.isTab) {
        // Switch tab without pushing on stack (fixes swipe back)
        router.navigate(item.route as any);
      } else {
        router.push(item.route as any);
      }
    }
  };

  const handleLogout = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    Alert.alert(
      'Se déconnecter',
      'Êtes-vous sûr de vouloir vous déconnecter ?',
      [
        { text: 'Annuler', style: 'cancel' },
        { text: 'Déconnexion', style: 'destructive', onPress: () => {
          useAuthStore.getState().logout();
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
            Mon Profil
          </Text>
        </View>

        {/* ═══ PREMIUM AVATAR CARD ═══ */}
        <MotiView
          from={{ opacity: 0, translateY: 15 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 400 }}
        >
          <View style={{
            marginHorizontal: 20, marginBottom: 20,
            backgroundColor: theme.colors.ebene,
            borderRadius: theme.radius.md,
            padding: 24,
            overflow: 'hidden',
          }}>
            {/* Subtle gradient overlay */}
            <View style={{
              position: 'absolute', top: 0, right: 0, width: 200, height: 200,
              borderRadius: 100,
              backgroundColor: theme.colors.brunDore,
              opacity: 0.08,
              transform: [{ translateX: 60 }, { translateY: -60 }],
            }} />

            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              {/* Avatar */}
              <TouchableOpacity onPress={pickImage} activeOpacity={0.8} style={{ position: 'relative' }}>
                <Image 
                  source={{ uri: avatarUri }}
                  style={{ width: 72, height: 72, borderRadius: 36, borderWidth: 2, borderColor: theme.colors.brunDore }}
                />
                <View style={{
                  position: 'absolute', bottom: -2, right: -2,
                  width: 26, height: 26, borderRadius: 13,
                  backgroundColor: theme.colors.success,
                  alignItems: 'center', justifyContent: 'center',
                  borderWidth: 2, borderColor: theme.colors.ebene,
                }}>
                  <Camera size={12} color="#FFFFFF" />
                </View>
              </TouchableOpacity>

              {/* Info */}
              <View style={{ marginLeft: 16, flex: 1 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
                  <Text style={{ fontFamily: theme.typography.fontDisplay, fontSize: 20, color: '#FFFFFF', marginRight: 6 }}>
                    Jasmina Duality
                  </Text>
                  <Crown size={14} color={theme.colors.brunDore} fill={theme.colors.brunDore} />
                </View>
                <Text style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>
                  jasmina@dualitystudio.fr
                </Text>
                <View style={{
                  flexDirection: 'row', alignItems: 'center', marginTop: 8,
                  backgroundColor: 'rgba(107,127,94,0.2)',
                  paddingHorizontal: 10, paddingVertical: 4,
                  borderRadius: theme.radius.pill, alignSelf: 'flex-start',
                }}>
                  <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: theme.colors.success, marginRight: 6 }} />
                  <Text style={{ fontSize: 11, fontWeight: 'bold', color: theme.colors.success }}>
                    Membre depuis Jan. 2025
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </MotiView>

        {/* ═══ PREMIUM STATS ═══ */}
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
                Votre activité
              </Text>
            </View>

            <View style={{ flexDirection: 'row' }}>
              {[
                { label: 'RDV\neffectués', value: '12' },
                { label: 'Locticiens\nfavoris', value: '5' },
                { label: 'Avis\ndéposés', value: '3' },
              ].map((stat, index) => (
                <View key={stat.label} style={{
                  flex: 1,
                  alignItems: 'center',
                  borderRightWidth: index < 2 ? 1 : 0,
                  borderRightColor: theme.colors.borderLight,
                }}>
                  <Text style={{
                    fontSize: 28, fontWeight: '800',
                    color: theme.colors.ebene, letterSpacing: -1,
                  }}>
                    {stat.value}
                  </Text>
                  <Text style={{
                    fontSize: 11, color: theme.colors.textTertiary,
                    textAlign: 'center', marginTop: 4, lineHeight: 15,
                  }}>
                    {stat.label}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        </MotiView>

        {/* ═══ MENU ═══ */}
        <MotiView
          from={{ opacity: 0, translateY: 15 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 400, delay: 300 }}
        >
          <View style={{
            marginHorizontal: 20,
            backgroundColor: theme.colors.surface,
            borderRadius: theme.radius.md,
            borderWidth: 1.5,
            borderColor: theme.colors.borderLight,
            overflow: 'hidden',
          }}>
            {MENU_ITEMS.map((item, index) => (
              <TouchableOpacity
                key={item.id}
                activeOpacity={0.7}
                onPress={() => handleMenuPress(item)}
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
                {item.badge > 0 && (
                  <View style={{
                    width: 22, height: 22, borderRadius: 11,
                    backgroundColor: theme.colors.success,
                    alignItems: 'center', justifyContent: 'center',
                    marginRight: 8,
                  }}>
                    <Text style={{ fontSize: 11, fontWeight: 'bold', color: '#FFF' }}>{item.badge}</Text>
                  </View>
                )}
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
          LockStudio v1.0.0 — Duality Studio
        </Text>
      </ScrollView>
    </View>
  );
}
