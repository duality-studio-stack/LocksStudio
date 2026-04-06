import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { MotiView } from 'moti';
import { Heart, Star } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

import { theme } from '@/constants/theme';

interface CardProps {
  name: string;
  location: string;
  distance: string;
  rating: number;
  reviews: number;
  price: number;
  badge: string;
  imageUrl?: string;
  onPress?: () => void;
  onFavorite?: () => void;
  isFavorite?: boolean;
}

export function Card({
  name,
  location,
  distance,
  rating,
  reviews,
  price,
  badge,
  imageUrl,
  onPress,
  onFavorite,
  isFavorite = false,
}: CardProps) {
  const handleFavorite = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    if (onFavorite) onFavorite();
  };

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      style={{
        backgroundColor: theme.colors.surface,
        borderRadius: theme.radius.md,
        borderWidth: 1.5,
        borderColor: theme.colors.borderLight,
        overflow: 'hidden',
        marginBottom: 16,
      }}
    >
      {/* Image */}
      <View style={{ height: 200, width: '100%', backgroundColor: theme.colors.brunDore }}>
        {imageUrl ? (
          <Image source={{ uri: imageUrl }} style={{ width: '100%', height: '100%' }} resizeMode="cover" />
        ) : (
          <View style={{ width: '100%', height: '100%', backgroundColor: theme.colors.brunDore, opacity: 0.8 }} />
        )}
        
        {/* Badge */}
        <View style={{
          position: 'absolute', top: 12, left: 12,
          backgroundColor: 'rgba(255,255,255,0.92)',
          paddingHorizontal: 12, paddingVertical: 4,
          borderRadius: theme.radius.pill,
        }}>
          <Text style={{ fontSize: 12, fontWeight: 'bold', color: theme.colors.brunDore }}>{badge}</Text>
        </View>

        {/* Fav */}
        <TouchableOpacity 
          style={{
            position: 'absolute', top: 12, right: 12,
            width: 36, height: 36,
            backgroundColor: 'rgba(255,255,255,0.92)',
            borderRadius: 18,
            alignItems: 'center', justifyContent: 'center',
          }}
          onPress={handleFavorite}
        >
          <MotiView
            animate={{ scale: isFavorite ? 1.2 : 1 }}
            transition={{ type: 'spring', damping: 8, stiffness: 200 }}
          >
            <Heart size={18} color={isFavorite ? '#B85450' : '#8B6F47'} fill={isFavorite ? '#B85450' : 'transparent'} />
          </MotiView>
        </TouchableOpacity>
      </View>
      
      {/* Info */}
      <View style={{ padding: 16 }}>
        <Text style={{ fontWeight: 'bold', fontSize: 16, color: theme.colors.ebene, marginBottom: 4 }}>{name}</Text>
        <Text style={{ fontSize: 13, color: theme.colors.textTertiary, marginBottom: 8 }}>
          {location} • {distance}
        </Text>
        
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Star size={14} color="#C49A3C" fill="#C49A3C" />
            <Text style={{ fontSize: 13, fontWeight: 'bold', color: theme.colors.textSecondary, marginLeft: 4 }}>
              {rating.toFixed(1)} <Text style={{ fontWeight: 'normal', color: theme.colors.textTertiary }}>({reviews})</Text>
            </Text>
          </View>
          <Text style={{ fontSize: 13, fontWeight: '600', color: theme.colors.textSecondary }}>
            Dès {price}€
          </Text>
        </View>

        {/* Book Button */}
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={onPress}
          style={{
            backgroundColor: theme.colors.brunDore,
            paddingVertical: 12,
            borderRadius: theme.radius.pill,
            alignItems: 'center',
          }}
        >
          <Text style={{ color: '#FFFFFF', fontSize: 14, fontWeight: 'bold' }}>Voir le profil</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}
