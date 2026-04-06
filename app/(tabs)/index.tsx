import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Search, Star, MapPin } from 'lucide-react-native';
import { MotiView } from 'moti';
import * as Haptics from 'expo-haptics';

import { theme } from '@/constants/theme';
import { Input } from '@/components/ui/Input';
import { CATEGORIES, PROS, getProsByCategory, type Pro } from '@/constants/data';

// Mini card for horizontal scroll
function MiniCard({ pro, onPress }: { pro: Pro; onPress: () => void }) {
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); onPress(); }}
      style={{
        width: 160, marginRight: 12,
        backgroundColor: theme.colors.surface,
        borderRadius: theme.radius.md,
        borderWidth: 1, borderColor: theme.colors.borderLight,
        overflow: 'hidden',
      }}
    >
      <Image
        source={{ uri: pro.imageUrl }}
        style={{ width: 160, height: 110, backgroundColor: theme.colors.creme }}
        resizeMode="cover"
      />
      <View style={{ padding: 10 }}>
        <Text numberOfLines={1} style={{ fontSize: 13, fontWeight: 'bold', color: theme.colors.ebene, marginBottom: 2 }}>
          {pro.name}
        </Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
          <MapPin size={10} color={theme.colors.textTertiary} />
          <Text numberOfLines={1} style={{ fontSize: 11, color: theme.colors.textTertiary, marginLeft: 3 }}>
            {pro.location}
          </Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Star size={11} color="#C49A3C" fill="#C49A3C" />
            <Text style={{ fontSize: 11, fontWeight: 'bold', color: theme.colors.textSecondary, marginLeft: 3 }}>
              {pro.rating}
            </Text>
          </View>
          <Text style={{ fontSize: 11, fontWeight: '600', color: theme.colors.brunDore }}>
            {pro.price}€
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

// Category Section
function CategorySection({ category, index }: { category: typeof CATEGORIES[0]; index: number }) {
  const router = useRouter();
  const pros = getProsByCategory(category.id).slice(0, 10);

  if (pros.length === 0) return null;

  return (
    <MotiView
      from={{ opacity: 0, translateY: 10 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: 'timing', duration: 350, delay: Math.min(index * 60, 400) }}
      style={{ marginBottom: 28 }}
    >
      <View style={{ paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
        <Text style={{ fontSize: 18, marginRight: 6 }}>{category.emoji}</Text>
        <Text style={{ fontFamily: theme.typography.fontDisplay, fontSize: 16, color: theme.colors.ebene }}>
          {category.title}
        </Text>
        <Text style={{ fontSize: 12, color: theme.colors.textTertiary, marginLeft: 8 }}>
          ({pros.length})
        </Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingLeft: 20, paddingRight: 8 }}
      >
        {pros.map((pro) => (
          <MiniCard
            key={pro.id}
            pro={pro}
            onPress={() => router.push(`/pro/${pro.id}`)}
          />
        ))}
      </ScrollView>
    </MotiView>
  );
}

export default function ExploreScreen() {
  const insets = useSafeAreaInsets();
  const [searchQuery, setSearchQuery] = useState('');

  // Filter categories that have results
  const visibleCategories = CATEGORIES.filter(cat => getProsByCategory(cat.id).length > 0);

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.backgroundWarm }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 120, paddingTop: insets.top + 16 }}
      >
        {/* Header */}
        <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
          <Text style={{ fontFamily: theme.typography.fontAccent, fontSize: 28, color: theme.colors.ebene, marginBottom: 4 }}>
            Trouvez votre Locticien
          </Text>
          <Text style={{ fontSize: 15, color: theme.colors.textSecondary }}>
            {PROS.length} experts vérifiés près de chez vous.
          </Text>
        </View>

        {/* Search */}
        <View style={{ paddingHorizontal: 20, marginBottom: 24 }}>
          <Input
            placeholder="Rechercher une ville, un style..."
            icon={<Search size={18} color={theme.colors.textTertiary} />}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Category Chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginBottom: 24 }}
          contentContainerStyle={{ paddingHorizontal: 20 }}
        >
          {visibleCategories.slice(0, 10).map((cat) => (
            <TouchableOpacity
              key={cat.id}
              activeOpacity={0.8}
              style={{
                flexDirection: 'row', alignItems: 'center',
                backgroundColor: theme.colors.surface,
                borderWidth: 1, borderColor: theme.colors.borderLight,
                borderRadius: theme.radius.pill,
                paddingHorizontal: 14, paddingVertical: 8, marginRight: 8,
              }}
            >
              <Text style={{ fontSize: 14, marginRight: 4 }}>{cat.emoji}</Text>
              <Text style={{ fontSize: 13, fontWeight: '600', color: theme.colors.textSecondary }}>
                {cat.title}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Category Sections with Horizontal Cards */}
        {visibleCategories.map((cat, i) => (
          <CategorySection key={cat.id} category={cat} index={i} />
        ))}

      </ScrollView>
    </View>
  );
}
