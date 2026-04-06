import React, { useState, useRef } from 'react';
import { View, Text, FlatList, ScrollView, TouchableOpacity, Image, Dimensions, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Heart, UserPlus, MapPin, Clock, Tag } from 'lucide-react-native';
import { MotiView } from 'moti';
import * as Haptics from 'expo-haptics';

import { theme } from '@/constants/theme';

const { width, height } = Dimensions.get('window');

interface TikTokPost {
  id: string;
  image: string;
  likes: number;
  comments: number;
  proName: string;
  proAvatar: string;
  description: string;
  tags: string[];
  price: string;
  duration: string;
  location: string;
}

const CATEGORIES = ['Tous', 'Microlocks', 'Départ', 'Entretien', 'Coloration', 'Soin détox'];

const POSTS: TikTokPost[] = [
  { 
    id: '1', image: 'https://images.unsplash.com/photo-1611432579699-484f7990b127?auto=format&fit=crop&q=80',
    likes: 421, comments: 24, proName: 'Awa Diallo',
    proAvatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&h=100&fit=crop',
    description: 'Microlocks fraîchement installées. 12 heures de travail mais ça valait le coup ! ✨',
    tags: ['#microlocks', '#starterlocs', '#naturalhair'],
    price: '450€', duration: '12h00', location: 'Paris 11e'
  },
  { 
    id: '2', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80',
    likes: 318, comments: 12, proName: 'Malik Johnson',
    proAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    description: 'Entretien complet + styling sur locks épaisses type 4C. 💪🏾',
    tags: ['#retwist', '#locstyles', '#menslocs'],
    price: '80€', duration: '2h30', location: 'Lyon 3e'
  },
  { 
    id: '3', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80',
    likes: 856, comments: 89, proName: 'Chris Stylez',
    proAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    description: 'Soin détox incroyable. Regardez comment les cheveux respirent 🔥',
    tags: ['#locdetox', '#healthyhair'],
    price: '65€', duration: '1h00', location: 'Marseille'
  },
  { 
    id: '4', image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&q=80',
    likes: 189, comments: 5, proName: 'Fatou Kébé',
    proAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    description: 'Coloration violine sur locks matures. Protection maximale. 🍇',
    tags: ['#loccolor', '#purplelocs'],
    price: '120€', duration: '3h00', location: 'Bordeaux'
  },
  {
    id: '5', image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80',
    likes: 534, comments: 42, proName: 'Omar Sy Locks',
    proAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    description: 'Freeform locks vibes. Laissez la nature faire son oeuvre. 🌿',
    tags: ['#freeform', '#locjourney'],
    price: 'A partir de 50€', duration: '45min', location: 'Paris 18e'
  }
];

export default function InspirationScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [listHeight, setListHeight] = useState(height);
  const [activeViewableItem, setActiveViewableItem] = useState(POSTS[0].id);
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0]);

  // Determine the height of the FlatList container to enable precise paging
  const onLayout = (event: any) => {
    setListHeight(event.nativeEvent.layout.height);
  };

  const onViewableItemsChanged = useRef(({ viewableItems }: any) => {
    if (viewableItems.length > 0) {
      setActiveViewableItem(viewableItems[0].item.id);
    }
  }).current;

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 60,
  }).current;

  const renderPost = ({ item }: { item: TikTokPost }) => {
    const isActive = item.id === activeViewableItem;

    return (
      <View style={{ width, height: listHeight, backgroundColor: theme.colors.ebene, overflow: 'hidden' }}>
        {/* Post Image/Video */}
        <Image
          source={{ uri: item.image }}
          style={[StyleSheet.absoluteFillObject]}
          resizeMode="cover"
        />

        <View style={StyleSheet.absoluteFillObject}>

          {/* Right Sidebar Actions */}
          <View style={{
            position: 'absolute', right: 16, bottom: 90,
            alignItems: 'center', zIndex: 10
          }}>
            {/* Pro Avatar */}
            <TouchableOpacity 
              onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); router.push(`/pro/${item.id}`); }}
              style={{ alignItems: 'center', marginBottom: 28 }}
            >
              <View style={{
                width: 48, height: 48, borderRadius: 24,
                borderWidth: 2, borderColor: '#FFFFFF',
                backgroundColor: theme.colors.creme,
              }}>
                <Image source={{ uri: item.proAvatar }} style={{ width: '100%', height: '100%', borderRadius: 24 }} />
              </View>
              <View style={{
                position: 'absolute', bottom: -10,
                width: 22, height: 22, borderRadius: 11,
                backgroundColor: theme.colors.success,
                alignItems: 'center', justifyContent: 'center',
                borderWidth: 2, borderColor: '#FFFFFF',
              }}>
                <UserPlus size={12} color="#FFFFFF" strokeWidth={3} />
              </View>
            </TouchableOpacity>

            <ActionIcon icon={Heart} count={item.likes.toString()} />
          </View>

          {/* Bottom Info Section */}
          <View style={{
            position: 'absolute', left: 16, right: 80, bottom: 20,
            paddingBottom: insets.bottom || 20, zIndex: 10
          }}>
            <TouchableOpacity onPress={() => router.push(`/pro/${item.id}`)}>
              <Text style={{ 
                fontFamily: theme.typography.fontDisplay, fontSize: 18, 
                color: '#FFFFFF', fontWeight: 'bold', marginBottom: 6,
                textShadowColor: 'rgba(0,0,0,0.5)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 2
              }}>
                {item.proName}
              </Text>
            </TouchableOpacity>
            
            <Text style={{ 
              fontSize: 14, color: '#FFFFFF', lineHeight: 20, marginBottom: 8,
              textShadowColor: 'rgba(0,0,0,0.5)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 2
            }}>
              {item.description}
            </Text>

            {/* Price / Location / Duration Info Pills */}
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10, gap: 12 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Clock size={12} color={theme.colors.ivoire} />
                <Text style={{ fontSize: 12, color: '#FFF', marginLeft: 4, fontWeight: 'bold', textShadowColor: 'rgba(0,0,0,0.5)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 2 }}>
                  {item.duration}
                </Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <MapPin size={12} color={theme.colors.ivoire} />
                <Text style={{ fontSize: 12, color: '#FFF', marginLeft: 4, fontWeight: 'bold', textShadowColor: 'rgba(0,0,0,0.5)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 2 }}>
                  {item.location}
                </Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Tag size={12} color={theme.colors.successLight} />
                <Text style={{ fontSize: 13, color: theme.colors.successLight, marginLeft: 4, fontWeight: '900', textShadowColor: 'rgba(0,0,0,0.5)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 2 }}>
                  {item.price}
                </Text>
              </View>
            </View>
            
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
              {item.tags.map((tag) => (
                <Text key={tag} style={{ 
                  fontSize: 13, fontWeight: 'bold', color: theme.colors.ivoire,
                  textShadowColor: 'rgba(0,0,0,0.5)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 2
                }}>
                  {tag}
                </Text>
              ))}
            </View>
          </View>

        </View>
      </View>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.ebene }}>
      
      {/* Absolute Header with Categories */}
      <View style={{
        position: 'absolute', top: insets.top, left: 0, right: 0, zIndex: 100,
        paddingVertical: 10
      }}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          contentContainerStyle={{ paddingHorizontal: 16, alignItems: 'center' }}
        >
          {CATEGORIES.map((cat) => (
            <TouchableOpacity 
              key={cat}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                setActiveCategory(cat);
              }}
              style={{
                backgroundColor: activeCategory === cat ? theme.colors.success : 'rgba(0,0,0,0.4)',
                paddingHorizontal: 18, paddingVertical: 8,
                borderRadius: 20, marginRight: 8,
                borderWidth: 1, borderColor: activeCategory === cat ? theme.colors.success : 'rgba(255,255,255,0.3)'
              }}
            >
              <Text style={{ color: '#FFF', fontWeight: 'bold', fontSize: 13 }}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={{ flex: 1 }} onLayout={onLayout}>
        <FlatList
          data={POSTS}
          keyExtractor={(item) => item.id}
          renderItem={renderPost}
          pagingEnabled
          showsVerticalScrollIndicator={false}
          snapToInterval={listHeight}
          snapToAlignment="start"
          decelerationRate="fast"
          onViewableItemsChanged={onViewableItemsChanged}
          viewabilityConfig={viewabilityConfig}
          initialNumToRender={2}
          maxToRenderPerBatch={3}
          windowSize={5}
        />
      </View>
    </View>
  );
}

// Helper for right sidebar icons
const ActionIcon = ({ icon: Icon, count }: { icon: any; count: string }) => {
  const [isActive, setIsActive] = useState(false);

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        setIsActive(!isActive);
      }}
      style={{ alignItems: 'center', marginBottom: 20 }}
    >
      <View style={{
        width: 44, height: 44, borderRadius: 22,
        backgroundColor: 'rgba(0,0,0,0.2)',
        alignItems: 'center', justifyContent: 'center',
        marginBottom: 4,
      }}>
        <Icon size={26} color={isActive ? theme.colors.success : '#FFFFFF'} fill={isActive ? theme.colors.success : 'transparent'} />
      </View>
      <Text style={{ fontSize: 13, fontWeight: '600', color: '#FFFFFF', textShadowColor: 'rgba(0,0,0,0.5)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 2 }}>
        {count}
      </Text>
    </TouchableOpacity>
  );
};
