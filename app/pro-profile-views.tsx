import React, { useRef, useEffect } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, Animated, Easing,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  ChevronLeft, TrendingUp, TrendingDown, Eye,
  MapPin, Smartphone, Globe, Users,
} from 'lucide-react-native';
import { MotiView } from 'moti';

import { theme } from '@/constants/theme';

// ─── Mock data ────────────────────────────────────────────────────────────────

const WEEKLY = [
  { day: 'Lun', views: 14 },
  { day: 'Mar', views: 22 },
  { day: 'Mer', views: 18 },
  { day: 'Jeu', views: 31 },
  { day: 'Ven', views: 27 },
  { day: 'Sam', views: 38 },
  { day: 'Dim', views: 20 },
];

const MAX_VIEWS = Math.max(...WEEKLY.map(d => d.views));

const MONTHLY = [
  { week: 'Sem 1', views: 89 },
  { week: 'Sem 2', views: 112 },
  { week: 'Sem 3', views: 98 },
  { week: 'Sem 4', views: 127 },
];

const SOURCES = [
  { label: 'Recherche dans l\'app', icon: Smartphone, value: 68, color: theme.colors.success },
  { label: 'Profil partagé', icon: Globe, value: 21, color: theme.colors.brunDore },
  { label: 'Recommandation', icon: Users, value: 11, color: '#C49A3C' },
];

const TOP_CITIES = [
  { city: 'Paris', pct: 44 },
  { city: 'Lyon', pct: 22 },
  { city: 'Marseille', pct: 18 },
  { city: 'Bordeaux', pct: 10 },
  { city: 'Autres', pct: 6 },
];

// ─── Bar chart bar ────────────────────────────────────────────────────────────

function AnimatedBar({ views, maxViews, delay, isToday }: {
  views: number; maxViews: number; delay: number; isToday?: boolean;
}) {
  const height = useRef(new Animated.Value(0)).current;
  const BAR_MAX = 110;

  useEffect(() => {
    Animated.timing(height, {
      toValue: (views / maxViews) * BAR_MAX,
      duration: 600,
      delay,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, []);

  return (
    <Animated.View style={{
      height,
      width: 28,
      borderRadius: 6,
      backgroundColor: isToday ? theme.colors.success : theme.colors.ebene + '20',
      alignSelf: 'flex-end',
    }} />
  );
}

// ─── Source row ───────────────────────────────────────────────────────────────

function SourceRow({ label, icon: Icon, value, color, delay }: {
  label: string; icon: any; value: number; color: string; delay: number;
}) {
  const width = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(width, {
      toValue: value,
      duration: 700,
      delay,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, []);

  return (
    <MotiView
      from={{ opacity: 0, translateX: -8 }}
      animate={{ opacity: 1, translateX: 0 }}
      transition={{ type: 'timing', duration: 300, delay }}
      style={{ marginBottom: 16 }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
        <View style={{
          width: 30, height: 30, borderRadius: 8,
          backgroundColor: color + '18',
          alignItems: 'center', justifyContent: 'center', marginRight: 10,
        }}>
          <Icon size={14} color={color} />
        </View>
        <Text style={{ flex: 1, fontSize: 13, color: theme.colors.textSecondary, fontWeight: '500' }}>
          {label}
        </Text>
        <Text style={{ fontSize: 14, fontWeight: '800', color: theme.colors.ebene }}>
          {value}%
        </Text>
      </View>
      <View style={{
        height: 6, borderRadius: 3,
        backgroundColor: theme.colors.borderLight,
        overflow: 'hidden',
      }}>
        <Animated.View style={{
          height: 6, borderRadius: 3,
          backgroundColor: color,
          width: width.interpolate({ inputRange: [0, 100], outputRange: ['0%', '100%'] }),
        }} />
      </View>
    </MotiView>
  );
}

// ─── Screen ───────────────────────────────────────────────────────────────────

export default function ProProfileViewsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const totalWeek = WEEKLY.reduce((s, d) => s + d.views, 0);
  const prevWeek = 144;
  const delta = totalWeek - prevWeek;
  const deltaUp = delta >= 0;

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.backgroundWarm }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 60 }}
        showsVerticalScrollIndicator={false}
      >

        {/* ── Header ── */}
        <View style={{
          backgroundColor: theme.colors.ebene,
          paddingTop: insets.top + 12,
          paddingBottom: 32,
          paddingHorizontal: 20,
        }}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={{
              width: 40, height: 40, borderRadius: 20,
              backgroundColor: 'rgba(255,255,255,0.08)',
              alignItems: 'center', justifyContent: 'center',
              marginBottom: 20,
            }}
          >
            <ChevronLeft size={22} color="#FFFFFF" />
          </TouchableOpacity>

          <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' }}>
            <View>
              <Text style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', marginBottom: 6 }}>
                VUES DU PROFIL
              </Text>
              <MotiView
                from={{ opacity: 0, translateY: 8 }}
                animate={{ opacity: 1, translateY: 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 18 }}
              >
                <Text style={{ fontSize: 52, fontWeight: '800', color: '#FFFFFF', letterSpacing: -2, lineHeight: 56 }}>
                  {totalWeek}
                </Text>
              </MotiView>
              <Text style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', marginTop: 4 }}>
                cette semaine
              </Text>
            </View>

            <View style={{ alignItems: 'flex-end' }}>
              <View style={{
                flexDirection: 'row', alignItems: 'center',
                backgroundColor: deltaUp ? theme.colors.success + '25' : theme.colors.error + '25',
                borderRadius: theme.radius.pill,
                paddingHorizontal: 12, paddingVertical: 6, marginBottom: 6,
              }}>
                {deltaUp
                  ? <TrendingUp size={14} color={theme.colors.success} />
                  : <TrendingDown size={14} color={theme.colors.error} />
                }
                <Text style={{
                  fontSize: 13, fontWeight: 'bold', marginLeft: 5,
                  color: deltaUp ? theme.colors.success : theme.colors.error,
                }}>
                  {deltaUp ? '+' : ''}{delta} vs sem. préc.
                </Text>
              </View>
              <View style={{
                width: 52, height: 52, borderRadius: 26,
                backgroundColor: 'rgba(255,255,255,0.07)',
                alignItems: 'center', justifyContent: 'center',
              }}>
                <Eye size={24} color={theme.colors.success} />
              </View>
            </View>
          </View>
        </View>

        {/* ── Graphe semaine ── */}
        <MotiView
          from={{ opacity: 0, translateY: 10 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 350, delay: 100 }}
          style={{
            marginHorizontal: 20, marginTop: 24, marginBottom: 20,
            backgroundColor: theme.colors.surface,
            borderRadius: theme.radius.lg,
            borderWidth: 1.5, borderColor: theme.colors.borderLight,
            padding: 20,
          }}
        >
          <Text style={{ fontSize: 12, fontWeight: 'bold', color: theme.colors.textTertiary, letterSpacing: 0.7, marginBottom: 20 }}>
            CETTE SEMAINE — JOUR PAR JOUR
          </Text>

          <View style={{
            flexDirection: 'row', alignItems: 'flex-end',
            justifyContent: 'space-between', height: 120, marginBottom: 10,
          }}>
            {WEEKLY.map((d, i) => (
              <View key={d.day} style={{ alignItems: 'center', flex: 1 }}>
                <Text style={{
                  fontSize: 11, fontWeight: '700',
                  color: i === 6 ? theme.colors.success : theme.colors.ebene,
                  marginBottom: 6,
                }}>
                  {d.views}
                </Text>
                <AnimatedBar
                  views={d.views}
                  maxViews={MAX_VIEWS}
                  delay={i * 60}
                  isToday={i === 6}
                />
              </View>
            ))}
          </View>

          <View style={{
            flexDirection: 'row', justifyContent: 'space-between',
            borderTopWidth: 1, borderTopColor: theme.colors.borderLight,
            paddingTop: 10,
          }}>
            {WEEKLY.map((d, i) => (
              <Text key={d.day} style={{
                flex: 1, textAlign: 'center', fontSize: 11,
                color: i === 6 ? theme.colors.success : theme.colors.textTertiary,
                fontWeight: i === 6 ? '700' : '400',
              }}>
                {d.day}
              </Text>
            ))}
          </View>
        </MotiView>

        {/* ── Évolution mensuelle ── */}
        <MotiView
          from={{ opacity: 0, translateY: 10 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 350, delay: 200 }}
          style={{
            marginHorizontal: 20, marginBottom: 20,
            backgroundColor: theme.colors.surface,
            borderRadius: theme.radius.lg,
            borderWidth: 1.5, borderColor: theme.colors.borderLight,
            overflow: 'hidden',
          }}
        >
          <View style={{ padding: 20, paddingBottom: 0 }}>
            <Text style={{ fontSize: 12, fontWeight: 'bold', color: theme.colors.textTertiary, letterSpacing: 0.7, marginBottom: 16 }}>
              ÉVOLUTION MENSUELLE
            </Text>
          </View>
          {MONTHLY.map((m, i) => (
            <View key={m.week} style={{
              flexDirection: 'row', alignItems: 'center',
              paddingHorizontal: 20, paddingVertical: 14,
              borderBottomWidth: i < MONTHLY.length - 1 ? 1 : 0,
              borderBottomColor: theme.colors.borderLight,
            }}>
              <Text style={{ width: 60, fontSize: 13, color: theme.colors.textTertiary, fontWeight: '500' }}>
                {m.week}
              </Text>
              <View style={{ flex: 1, height: 8, borderRadius: 4, backgroundColor: theme.colors.borderLight, marginHorizontal: 14 }}>
                <View style={{
                  height: 8, borderRadius: 4,
                  backgroundColor: i === MONTHLY.length - 1 ? theme.colors.success : theme.colors.ebene + '30',
                  width: `${(m.views / 127) * 100}%`,
                }} />
              </View>
              <Text style={{
                fontSize: 15, fontWeight: '800',
                color: i === MONTHLY.length - 1 ? theme.colors.success : theme.colors.ebene,
                width: 36, textAlign: 'right',
              }}>
                {m.views}
              </Text>
            </View>
          ))}
        </MotiView>

        {/* ── Sources de trafic ── */}
        <MotiView
          from={{ opacity: 0, translateY: 10 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 350, delay: 300 }}
          style={{
            marginHorizontal: 20, marginBottom: 20,
            backgroundColor: theme.colors.surface,
            borderRadius: theme.radius.lg,
            borderWidth: 1.5, borderColor: theme.colors.borderLight,
            padding: 20,
          }}
        >
          <Text style={{ fontSize: 12, fontWeight: 'bold', color: theme.colors.textTertiary, letterSpacing: 0.7, marginBottom: 20 }}>
            SOURCES DE TRAFIC
          </Text>
          {SOURCES.map((s, i) => (
            <SourceRow key={s.label} {...s} delay={300 + i * 80} />
          ))}
        </MotiView>

        {/* ── Top villes ── */}
        <MotiView
          from={{ opacity: 0, translateY: 10 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 350, delay: 400 }}
          style={{
            marginHorizontal: 20, marginBottom: 8,
            backgroundColor: theme.colors.surface,
            borderRadius: theme.radius.lg,
            borderWidth: 1.5, borderColor: theme.colors.borderLight,
            overflow: 'hidden',
          }}
        >
          <View style={{ padding: 20, paddingBottom: 0 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 16, gap: 8 }}>
              <MapPin size={14} color={theme.colors.brunDore} />
              <Text style={{ fontSize: 12, fontWeight: 'bold', color: theme.colors.textTertiary, letterSpacing: 0.7 }}>
                TOP VILLES
              </Text>
            </View>
          </View>
          {TOP_CITIES.map((c, i) => (
            <View key={c.city} style={{
              flexDirection: 'row', alignItems: 'center',
              paddingHorizontal: 20, paddingVertical: 13,
              borderBottomWidth: i < TOP_CITIES.length - 1 ? 1 : 0,
              borderBottomColor: theme.colors.borderLight,
            }}>
              <View style={{
                width: 26, height: 26, borderRadius: 13,
                backgroundColor: i === 0 ? theme.colors.brunDore + '20' : theme.colors.ivoire,
                alignItems: 'center', justifyContent: 'center', marginRight: 12,
              }}>
                <Text style={{
                  fontSize: 11, fontWeight: '800',
                  color: i === 0 ? theme.colors.brunDore : theme.colors.textTertiary,
                }}>
                  {i + 1}
                </Text>
              </View>
              <Text style={{ flex: 1, fontSize: 14, fontWeight: '600', color: theme.colors.ebene }}>
                {c.city}
              </Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <View style={{ width: 80, height: 6, borderRadius: 3, backgroundColor: theme.colors.borderLight }}>
                  <View style={{
                    height: 6, borderRadius: 3,
                    backgroundColor: i === 0 ? theme.colors.brunDore : theme.colors.ebene + '25',
                    width: `${c.pct}%`,
                  }} />
                </View>
                <Text style={{ fontSize: 13, fontWeight: '700', color: theme.colors.textSecondary, width: 32, textAlign: 'right' }}>
                  {c.pct}%
                </Text>
              </View>
            </View>
          ))}
        </MotiView>

      </ScrollView>
    </View>
  );
}
