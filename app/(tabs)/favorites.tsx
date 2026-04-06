import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Heart, Star, MapPin } from 'lucide-react-native';
import { MotiView } from 'moti';
import * as Haptics from 'expo-haptics';

import { theme } from '@/constants/theme';

const FAVORITE_PROS = [
  {
    id: '1',
    name: 'Awa Diallo',
    location: 'Paris 11e',
    rating: 4.9,
    reviews: 127,
    specialty: 'Départ de locks',
    image: 'https://images.unsplash.com/photo-1613042485959-9b2a3e8e5a3e?w=400&h=400&fit=crop',
  },
  {
    id: '2',
    name: 'Malik Johnson',
    location: 'Lyon 3e',
    rating: 4.7,
    reviews: 89,
    specialty: 'Entretien',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&h=400&fit=crop',
  },
  {
    id: '3',
    name: 'Chris Stylez',
    location: 'Marseille 2e',
    rating: 4.8,
    reviews: 210,
    specialty: 'Locks fines',
    image: 'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?w=400&h=400&fit=crop',
  },
  {
    id: '4',
    name: 'Fatou Kébé',
    location: 'Bordeaux',
    rating: 4.6,
    reviews: 54,
    specialty: 'Soins',
    image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400&h=400&fit=crop',
  },
  {
    id: '5',
    name: 'Omar Sy Locks',
    location: 'Toulouse',
    rating: 5.0,
    reviews: 38,
    specialty: 'Réparation',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
  },
];

export default function FavoritesScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const handleRemoveFav = (id: string) => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.backgroundWarm }}>
      <ScrollView 
        style={{ flex: 1 }} 
        contentContainerStyle={{ paddingBottom: 120, paddingTop: insets.top + 16 }}
      >
        {/* Header */}
        <View style={{ paddingHorizontal: 20, marginBottom: 8 }}>
          <Text style={{ fontFamily: theme.typography.fontAccent, fontSize: 28, color: theme.colors.ebene }}>
            Favoris
          </Text>
          <Text style={{ fontSize: 14, color: theme.colors.textTertiary, marginTop: 4 }}>
            {FAVORITE_PROS.length} locticiens sauvegardés
          </Text>
        </View>

        {/* List */}
        <View style={{ paddingTop: 16 }}>
          {FAVORITE_PROS.map((pro, index) => (
            <MotiView
              key={pro.id}
              from={{ opacity: 0, translateX: -15 }}
              animate={{ opacity: 1, translateX: 0 }}
              transition={{ type: 'timing', duration: 350, delay: index * 80 }}
            >
              <TouchableOpacity
                activeOpacity={0.85}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  router.push(`/pro/${pro.id}`);
                }}
                style={{
                  marginHorizontal: 20, marginBottom: 12,
                  backgroundColor: theme.colors.surface,
                  borderRadius: theme.radius.md,
                  borderWidth: 1.5, borderColor: theme.colors.borderLight,
                  flexDirection: 'row',
                  overflow: 'hidden',
                }}
              >
                {/* Image */}
                <Image 
                  source={{ uri: pro.image }}
                  style={{ width: 100, height: 110, backgroundColor: theme.colors.creme }}
                  resizeMode="cover"
                />
                
                {/* Info */}
                <View style={{ flex: 1, padding: 14, justifyContent: 'space-between' }}>
                  <View>
                    <Text style={{ fontFamily: theme.typography.fontDisplay, fontSize: 16, color: theme.colors.ebene }}>
                      {pro.name}
                    </Text>
                    <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
                      <MapPin size={12} color={theme.colors.textTertiary} />
                      <Text style={{ fontSize: 12, color: theme.colors.textTertiary, marginLeft: 4 }}>
                        {pro.location}
                      </Text>
                    </View>
                  </View>

                  <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <Star size={13} color="#C49A3C" fill="#C49A3C" />
                      <Text style={{ fontSize: 13, fontWeight: 'bold', color: theme.colors.textSecondary, marginLeft: 4 }}>
                        {pro.rating}
                      </Text>
                      <Text style={{ fontSize: 11, color: theme.colors.textTertiary, marginLeft: 2 }}>
                        ({pro.reviews})
                      </Text>
                    </View>
                    <View style={{
                      backgroundColor: theme.colors.creme,
                      paddingHorizontal: 8, paddingVertical: 3,
                      borderRadius: theme.radius.pill,
                    }}>
                      <Text style={{ fontSize: 11, fontWeight: 'bold', color: theme.colors.brunChaud }}>
                        {pro.specialty}
                      </Text>
                    </View>
                  </View>
                </View>

                {/* Fav Icon */}
                <TouchableOpacity
                  onPress={() => handleRemoveFav(pro.id)}
                  style={{
                    position: 'absolute', top: 8, right: 8,
                    width: 32, height: 32, borderRadius: 16,
                    backgroundColor: 'rgba(255,255,255,0.9)',
                    alignItems: 'center', justifyContent: 'center',
                  }}
                >
                  <Heart size={16} color="#B85450" fill="#B85450" />
                </TouchableOpacity>
              </TouchableOpacity>
            </MotiView>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
