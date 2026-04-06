import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, StyleSheet, Easing } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuthStore } from '@/store/auth';
import { theme } from '@/constants/theme';

const LOCK_LETTERS = ['L', 'o', 'c', 'k'];

export default function SplashScreen() {
  const router = useRouter();
  const { isLoggedIn, role, hasSeenOnboarding } = useAuthStore();

  // Each letter of "Lock"
  const letterAnims = useRef(LOCK_LETTERS.map(() => new Animated.Value(0))).current;

  // "Studio" subtitle
  const studioOpacity = useRef(new Animated.Value(0)).current;
  const studioY = useRef(new Animated.Value(10)).current;

  // Divider line scale (horizontal)
  const lineScale = useRef(new Animated.Value(0)).current;

  // Tagline
  const taglineOpacity = useRef(new Animated.Value(0)).current;

  // Global screen exit
  const screenOpacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // ── Phase 1 : lettres "Lock" en stagger ──────────────────────────
    const letterSequence = LOCK_LETTERS.map((_, i) =>
      Animated.timing(letterAnims[i], {
        toValue: 1,
        duration: 420,
        delay: i * 90,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      })
    );

    // ── Phase 2 : ligne dorée ─────────────────────────────────────────
    const lineAnim = Animated.timing(lineScale, {
      toValue: 1,
      duration: 480,
      easing: Easing.out(Easing.quad),
      useNativeDriver: true,
    });

    // ── Phase 3 : "Studio" glisse ────────────────────────────────────
    const studioAnim = Animated.parallel([
      Animated.timing(studioOpacity, {
        toValue: 1,
        duration: 400,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      }),
      Animated.timing(studioY, {
        toValue: 0,
        duration: 400,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      }),
    ]);

    // ── Phase 4 : tagline ────────────────────────────────────────────
    const taglineAnim = Animated.timing(taglineOpacity, {
      toValue: 1,
      duration: 500,
      easing: Easing.out(Easing.quad),
      useNativeDriver: true,
    });

    // ── Séquence complète ────────────────────────────────────────────
    Animated.sequence([
      Animated.parallel(letterSequence),
      lineAnim,
      studioAnim,
      Animated.delay(160),
      taglineAnim,
    ]).start();

    // ── Exit après 2.8s ──────────────────────────────────────────────
    const timer = setTimeout(() => {
      Animated.timing(screenOpacity, {
        toValue: 0,
        duration: 600,
        easing: Easing.in(Easing.quad),
        useNativeDriver: true,
      }).start(() => {
        if (isLoggedIn) {
          router.replace(role === 'pro' ? '/(pro)' : '/(tabs)');
        } else {
          router.replace(hasSeenOnboarding ? '/login' : '/onboarding');
        }
      });
    }, 2800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <Animated.View style={[styles.container, { opacity: screenOpacity }]}>

      {/* ── "Lock" lettre par lettre ── */}
      <View style={styles.lockRow}>
        {LOCK_LETTERS.map((letter, i) => (
          <Animated.Text
            key={i}
            style={[
              styles.lockLetter,
              {
                opacity: letterAnims[i],
                transform: [
                  {
                    translateY: letterAnims[i].interpolate({
                      inputRange: [0, 1],
                      outputRange: [28, 0],
                    }),
                  },
                ],
              },
            ]}
          >
            {letter}
          </Animated.Text>
        ))}
      </View>

      {/* ── Ligne dorée ── */}
      <Animated.View
        style={[
          styles.divider,
          {
            transform: [{ scaleX: lineScale }],
          },
        ]}
      />

      {/* ── "Studio" en italique Playfair ── */}
      <Animated.Text
        style={[
          styles.studioText,
          {
            opacity: studioOpacity,
            transform: [{ translateY: studioY }],
          },
        ]}
      >
        Studio
      </Animated.Text>

      {/* ── Tagline ── */}
      <Animated.Text style={[styles.tagline, { opacity: taglineOpacity }]}>
        L'art des locks, sublimé
      </Animated.Text>

    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.ebene,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lockRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  lockLetter: {
    fontFamily: 'PlayfairDisplay_700Bold',
    fontSize: 76,
    color: '#FFFFFF',
    letterSpacing: 2,
    lineHeight: 84,
  },
  divider: {
    width: 160,
    height: 1.5,
    backgroundColor: theme.colors.orDoux,
    marginTop: 6,
    marginBottom: 10,
  },
  studioText: {
    fontFamily: 'PlayfairDisplay_400Regular_Italic',
    fontSize: 28,
    color: theme.colors.orDoux,
    letterSpacing: 10,
    textTransform: 'uppercase',
  },
  tagline: {
    fontFamily: 'Nunito_400Regular',
    fontSize: 13,
    color: 'rgba(255,255,255,0.35)',
    letterSpacing: 1.5,
    marginTop: 40,
    textTransform: 'uppercase',
  },
});
