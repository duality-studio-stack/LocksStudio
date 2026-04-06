import React, { useRef, useState } from 'react';
import { View, Text, FlatList, Dimensions, TouchableOpacity, Image, StyleSheet, Animated } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { MotiView } from 'moti';
import * as Haptics from 'expo-haptics';

import { theme } from '@/constants/theme';
import { useAuthStore } from '@/store/auth';

const { width, height } = Dimensions.get('window');

const SLIDES = [
  {
    id: '1',
    image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80',
    title: 'Prenez soin de votre couronne',
    description: 'LockStudio vous connecte avec les meilleurs experts pour sublimer vos locks au quotidien.',
  },
  {
    id: '2',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80',
    title: 'Trouvez l\'inspiration',
    description: 'Parcourez des centaines de créations, trouvez votre style et découvrez les artistes derrière chaque look.',
  },
  {
    id: '3',
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80',
    title: 'Réservez en un clic',
    description: 'Prenez rendez-vous facilement avec un professionnel près de chez vous. Plus d\'attente, juste du talent.',
  }
];

export default function OnboardingScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const setHasSeenOnboarding = useAuthStore(s => s.setHasSeenOnboarding);
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollX = useRef(new Animated.Value(0)).current;
  const slidesRef = useRef<FlatList>(null);

  const viewableItemsChanged = useRef(({ viewableItems }: any) => {
    if (viewableItems[0]) {
      setCurrentIndex(viewableItems[0].index);
    }
  }).current;

  const viewConfig = useRef({ viewAreaCoveragePercentThreshold: 50 }).current;

  const handleCreateAccount = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setHasSeenOnboarding();
    router.push('/signup');
  };

  const handleLogin = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setHasSeenOnboarding();
    router.push('/login');
  };

  return (
    <View style={styles.container}>
      <View style={{ flex: 1 }}>
        <FlatList
          data={SLIDES}
          keyExtractor={(item) => item.id}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          bounces={false}
          onScroll={Animated.event([{ nativeEvent: { contentOffset: { x: scrollX } } }], { useNativeDriver: false })}
          scrollEventThrottle={32}
          onViewableItemsChanged={viewableItemsChanged}
          viewabilityConfig={viewConfig}
          ref={slidesRef}
          renderItem={({ item }) => (
            <View style={{ width, height: height * 0.62 }}>
              <Image source={{ uri: item.image }} style={StyleSheet.absoluteFillObject} resizeMode="cover" />
            </View>
          )}
        />
      </View>

      {/* Content Section (Bottom) */}
      <View style={[styles.contentContainer, { paddingBottom: insets.bottom + 20 }]}>
        
        {/* Paginator */}
        <View style={styles.paginator}>
          {SLIDES.map((_, i) => {
            const inputRange = [(i - 1) * width, i * width, (i + 1) * width];
            const dotWidth = scrollX.interpolate({
              inputRange,
              outputRange: [8, 24, 8],
              extrapolate: 'clamp',
            });
            const opacity = scrollX.interpolate({
              inputRange,
              outputRange: [0.3, 1, 0.3],
              extrapolate: 'clamp',
            });
            return (
              <Animated.View key={i} style={[styles.dot, { width: dotWidth, opacity }]} />
            );
          })}
        </View>

        {/* Text */}
        <MotiView
          key={`text-${currentIndex}`}
          from={{ opacity: 0, translateY: 10 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 400 }}
          style={styles.textContainer}
        >
          <Text style={styles.title}>{SLIDES[currentIndex].title}</Text>
          <Text style={styles.description}>{SLIDES[currentIndex].description}</Text>
        </MotiView>

        {/* Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity activeOpacity={0.8} onPress={handleCreateAccount} style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>S'inscrire</Text>
          </TouchableOpacity>
          <TouchableOpacity activeOpacity={0.7} onPress={handleLogin} style={styles.secondaryButton}>
            <Text style={styles.secondaryButtonText}>J'ai déjà un compte</Text>
          </TouchableOpacity>
        </View>
        
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.backgroundWarm,
  },
  contentContainer: {
    paddingHorizontal: 24,
    backgroundColor: theme.colors.backgroundWarm,
    alignItems: 'center',
    marginTop: -40, // Pull up to overlap gradient
  },
  paginator: {
    flexDirection: 'row',
    height: 10,
    marginBottom: 24,
  },
  dot: {
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.success,
    marginHorizontal: 4,
  },
  textContainer: {
    alignItems: 'center',
    marginBottom: 40,
    height: 100, // Fixed height to prevent jumpiness between slides
  },
  title: {
    fontFamily: theme.typography.fontAccent,
    fontSize: 32,
    color: theme.colors.ebene,
    textAlign: 'center',
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 20,
  },
  buttonContainer: {
    width: '100%',
    gap: 16,
  },
  primaryButton: {
    backgroundColor: theme.colors.ebene,
    paddingVertical: 18,
    borderRadius: theme.radius.pill,
    alignItems: 'center',
    shadowColor: theme.colors.ebene,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  secondaryButton: {
    paddingVertical: 16,
    borderRadius: theme.radius.pill,
    alignItems: 'center',
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: theme.colors.borderMedium,
  },
  secondaryButtonText: {
    color: theme.colors.ebene,
    fontSize: 16,
    fontWeight: '700',
  }
});
