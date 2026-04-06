import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, Dimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { MapPin, Star, ChevronLeft, ChevronDown, ChevronUp, Clock, MessageCircle, Check } from 'lucide-react-native';
import { MotiView } from 'moti';
import * as Haptics from 'expo-haptics';

import { theme } from '@/constants/theme';
import { getProById } from '@/constants/data';

const { width: SCREEN_W } = Dimensions.get('window');
const CAROUSEL_W = SCREEN_W - 40;
const CAROUSEL_IMG_W = CAROUSEL_W * 0.75;

// ─── PRESTATIONS DATA ──────────────────────────────
const PRESTATIONS = [
  {
    id: 'depart',
    title: 'Départ de locks',
    price: 120,
    priceMax: 250,
    duration: '4h — 8h',
    shortDesc: 'Création complète de vos locks à partir de cheveux naturels.',
    includes: ['Diagnostic capillaire', 'Sectionnement personnalisé', 'Formation au crochet ou twist', 'Conseils d\'entretien post-séance', 'Produits naturels inclus'],
    images: [
      'https://images.unsplash.com/photo-1611432579699-484f7990b127?w=500&h=350&fit=crop',
      'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=500&h=350&fit=crop',
      'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=500&h=350&fit=crop',
    ],
  },
  {
    id: 'entretien',
    title: 'Entretien racines',
    price: 50,
    priceMax: 80,
    duration: '1h30 — 2h30',
    shortDesc: 'Reprise des repousses et remise en forme de vos locks.',
    includes: ['Retightening complet', 'Nettoyage des résidus', 'Hydratation profonde', 'Séparation des congos'],
    images: [
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=500&h=350&fit=crop',
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500&h=350&fit=crop',
    ],
  },
  {
    id: 'detox',
    title: 'Soin détox complet',
    price: 45,
    priceMax: 70,
    duration: '1h — 1h30',
    shortDesc: 'Nettoyage en profondeur pour des locks purifiées et légères.',
    includes: ['Bain bicarbonate + vinaigre de cidre', 'Rinçage aux herbes', 'Massage crânien relaxant', 'Huile de finition bio'],
    images: [
      'https://images.unsplash.com/photo-1523824921871-d6f1a15151f1?w=500&h=350&fit=crop',
      'https://images.unsplash.com/photo-1502767089025-6572583495f9?w=500&h=350&fit=crop',
      'https://images.unsplash.com/photo-1499557354967-2b2d8910bcca?w=500&h=350&fit=crop',
    ],
  },
  {
    id: 'repair',
    title: 'Réparation de locks',
    price: 30,
    priceMax: null,
    duration: 'À partir de 45min',
    shortDesc: 'Reconstruction de locks cassées, aminciées ou mal formées.',
    includes: ['Diagnostic de la casse', 'Réparation par interlocking', 'Renforcement kératine', 'Suivi post-réparation'],
    images: [
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=500&h=350&fit=crop',
    ],
  },
  {
    id: 'color',
    title: 'Coloration locks',
    price: 60,
    priceMax: 150,
    duration: '2h — 3h',
    shortDesc: 'Couleur, mèches ou balayage adaptés aux locks sans les fragiliser.',
    includes: ['Test de mèche préalable', 'Coloration sans ammoniaque', 'Soin post-coloration', 'Conseils d\'entretien couleur'],
    images: [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&h=350&fit=crop',
      'https://images.unsplash.com/photo-1554151228-14d9def656e4?w=500&h=350&fit=crop',
    ],
  },
];

// ─── PRESTATION CARD ────────────────────────────────
function PrestationCard({ prestation, onBook }: { prestation: typeof PRESTATIONS[0]; onBook: () => void }) {
  const [expanded, setExpanded] = useState(false);

  const toggle = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setExpanded(!expanded);
  };

  const priceLabel = prestation.priceMax
    ? `${prestation.price}€ — ${prestation.priceMax}€`
    : `À partir de ${prestation.price}€/lock`;

  return (
    <View style={{
      backgroundColor: theme.colors.surface,
      borderRadius: theme.radius.md,
      borderWidth: 1.5,
      borderColor: theme.colors.borderLight,
      marginBottom: 14,
      overflow: 'hidden',
    }}>
      {/* Image Carousel */}
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        decelerationRate="fast"
        snapToInterval={CAROUSEL_IMG_W + 8}
        contentContainerStyle={{ paddingHorizontal: 0 }}
      >
        {prestation.images.map((img, i) => (
          <Image
            key={i}
            source={{ uri: img }}
            style={{
              width: prestation.images.length === 1 ? CAROUSEL_W : CAROUSEL_IMG_W,
              height: 160,
              borderRadius: i === 0 ? 0 : theme.radius.sm,
              marginRight: i < prestation.images.length - 1 ? 8 : 0,
              backgroundColor: theme.colors.creme,
            }}
            resizeMode="cover"
          />
        ))}
      </ScrollView>

      {/* Dots indicator */}
      {prestation.images.length > 1 && (
        <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 8 }}>
          {prestation.images.map((_, i) => (
            <View key={i} style={{
              width: 6, height: 6, borderRadius: 3,
              backgroundColor: i === 0 ? theme.colors.brunDore : theme.colors.borderLight,
              marginHorizontal: 3,
            }} />
          ))}
        </View>
      )}

      {/* Content */}
      <View style={{ padding: 16 }}>
        {/* Title row */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
          <Text style={{ fontFamily: theme.typography.fontDisplay, fontSize: 17, color: theme.colors.ebene, flex: 1, marginRight: 8 }}>
            {prestation.title}
          </Text>
          <Text style={{ fontSize: 15, fontWeight: 'bold', color: theme.colors.brunDore }}>
            {prestation.price}€
          </Text>
        </View>

        {/* Duration + price range */}
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10 }}>
          <Clock size={13} color={theme.colors.textTertiary} />
          <Text style={{ fontSize: 13, color: theme.colors.textTertiary, marginLeft: 5 }}>
            {prestation.duration}
          </Text>
          <Text style={{ fontSize: 12, color: theme.colors.textDisabled, marginLeft: 10 }}>
            {priceLabel}
          </Text>
        </View>

        {/* Short description */}
        <Text style={{ fontSize: 14, color: theme.colors.textSecondary, lineHeight: 20, marginBottom: 12 }}>
          {prestation.shortDesc}
        </Text>

        {/* Expand toggle */}
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={toggle}
          style={{
            flexDirection: 'row', alignItems: 'center',
            paddingVertical: 8,
            borderTopWidth: 1, borderTopColor: theme.colors.borderLight,
          }}
        >
          <Text style={{ fontSize: 13, fontWeight: 'bold', color: theme.colors.brunDore, flex: 1 }}>
            {expanded ? 'Masquer les détails' : 'Voir ce qui est inclus'}
          </Text>
          {expanded ? (
            <ChevronUp size={16} color={theme.colors.brunDore} />
          ) : (
            <ChevronDown size={16} color={theme.colors.brunDore} />
          )}
        </TouchableOpacity>

        {/* Expanded content */}
        {expanded && (
          <MotiView
            from={{ opacity: 0, translateY: -8 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 250 }}
            style={{ paddingTop: 8 }}
          >
            {prestation.includes.map((item, i) => (
              <View key={i} style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
                <View style={{
                  width: 20, height: 20, borderRadius: 10,
                  backgroundColor: theme.colors.successLight,
                  alignItems: 'center', justifyContent: 'center',
                  marginRight: 10,
                }}>
                  <Check size={12} color={theme.colors.success} strokeWidth={3} />
                </View>
                <Text style={{ fontSize: 14, color: theme.colors.textSecondary }}>{item}</Text>
              </View>
            ))}

            {/* Book this specific service */}
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={onBook}
              style={{
                backgroundColor: theme.colors.brunDore,
                paddingVertical: 14,
                borderRadius: theme.radius.pill,
                alignItems: 'center',
                marginTop: 10,
              }}
            >
              <Text style={{ color: '#FFF', fontSize: 14, fontWeight: 'bold' }}>Réserver cette prestation</Text>
            </TouchableOpacity>
          </MotiView>
        )}
      </View>
    </View>
  );
}

// ─── MAIN SCREEN ────────────────────────────────────
export default function ProProfileScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const pro = getProById(id as string);

  const name = pro?.name ?? 'Locticien';
  const location = pro?.location ?? '';
  const rating = pro?.rating ?? 4.5;
  const reviews = pro?.reviews ?? 0;
  const description = pro?.description ?? 'Professionnel passionné des locks.';
  const specialties = pro?.specialties ?? ['Locks'];
  const imageUrl = pro?.imageUrl;
  const price = pro?.price ?? 50;
  const badge = pro?.badge ?? '';

  const handleBook = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    router.push(`/booking/${id}/services`);
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.backgroundWarm }}>
      {/* Custom Header */}
      <View style={{
        position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10,
        paddingTop: insets.top + 8, paddingHorizontal: 16, paddingBottom: 12,
      }}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={{
            width: 40, height: 40, borderRadius: 20,
            backgroundColor: 'rgba(255,255,255,0.92)',
            alignItems: 'center', justifyContent: 'center',
          }}
        >
          <ChevronLeft size={22} color={theme.colors.ebene} />
        </TouchableOpacity>
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 140 }}>
        {/* Cover */}
        <View style={{ height: 280, width: '100%', backgroundColor: theme.colors.creme }}>
          {imageUrl ? (
            <Image source={{ uri: imageUrl }} style={{ width: '100%', height: '100%' }} resizeMode="cover" />
          ) : (
            <View style={{ width: '100%', height: '100%', backgroundColor: theme.colors.brunDore }} />
          )}
        </View>

        <View style={{ paddingHorizontal: 20, marginTop: -40 }}>
          {/* Info Card */}
          <View style={{
            backgroundColor: theme.colors.surface,
            borderRadius: theme.radius.md,
            padding: 20, borderWidth: 1.5, borderColor: theme.colors.borderLight,
          }}>
            {badge ? (
              <View style={{
                alignSelf: 'flex-start',
                backgroundColor: theme.colors.ivoire,
                paddingHorizontal: 10, paddingVertical: 3,
                borderRadius: theme.radius.sm, marginBottom: 10,
              }}>
                <Text style={{ fontSize: 12, fontWeight: 'bold', color: theme.colors.brunDore }}>{badge}</Text>
              </View>
            ) : null}

            <Text style={{ fontFamily: theme.typography.fontAccent, fontSize: 26, color: theme.colors.ebene, marginBottom: 4 }}>
              {name}
            </Text>

            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
              <MapPin size={16} color={theme.colors.textTertiary} />
              <Text style={{ fontSize: 14, color: theme.colors.textSecondary, marginLeft: 4 }}>{location}</Text>
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Star size={16} color="#C49A3C" fill="#C49A3C" />
                <Text style={{ fontSize: 14, fontWeight: 'bold', color: theme.colors.textSecondary, marginLeft: 4 }}>
                  {rating.toFixed(1)} <Text style={{ fontWeight: 'normal', color: theme.colors.textTertiary }}>({reviews} avis)</Text>
                </Text>
              </View>
              <Text style={{ fontSize: 16, fontWeight: 'bold', color: theme.colors.brunDore }}>Dès {price}€</Text>
            </View>
          </View>

          {/* Bio */}
          <View style={{ marginTop: 24 }}>
            <Text style={{ fontFamily: theme.typography.fontDisplay, fontSize: 18, color: theme.colors.ebene, marginBottom: 10 }}>
              À propos
            </Text>
            <Text style={{ fontSize: 15, color: theme.colors.textSecondary, lineHeight: 24 }}>{description}</Text>
          </View>

          {/* Specialties */}
          <View style={{ marginTop: 24 }}>
            <Text style={{ fontFamily: theme.typography.fontDisplay, fontSize: 18, color: theme.colors.ebene, marginBottom: 12 }}>
              Spécialités
            </Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
              {specialties.map((spec) => (
                <View key={spec} style={{
                  backgroundColor: theme.colors.creme,
                  paddingHorizontal: 14, paddingVertical: 6,
                  borderRadius: theme.radius.pill, marginRight: 8, marginBottom: 8,
                }}>
                  <Text style={{ color: theme.colors.brunChaud, fontWeight: 'bold', fontSize: 13 }}>{spec}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* ═══ PRESTATIONS SECTION ═══ */}
          <View style={{ marginTop: 28 }}>
            <Text style={{ fontFamily: theme.typography.fontDisplay, fontSize: 18, color: theme.colors.ebene, marginBottom: 14 }}>
              Prestations & Tarifs
            </Text>

            {PRESTATIONS.map((p) => (
              <PrestationCard key={p.id} prestation={p} onBook={handleBook} />
            ))}
          </View>

          {/* Contact */}
          <View style={{ marginTop: 12, marginBottom: 32 }}>
            <Text style={{ fontFamily: theme.typography.fontDisplay, fontSize: 18, color: theme.colors.ebene, marginBottom: 12 }}>
              Contact
            </Text>
            <TouchableOpacity
              activeOpacity={0.8}
              style={{
                flexDirection: 'row', alignItems: 'center',
                backgroundColor: theme.colors.surface,
                borderWidth: 1, borderColor: theme.colors.borderLight,
                borderRadius: theme.radius.md, padding: 14,
              }}
            >
              <MessageCircle size={20} color={theme.colors.brunDore} />
              <Text style={{ fontSize: 14, fontWeight: '600', color: theme.colors.ebene, marginLeft: 10 }}>
                Envoyer un message
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* ===== FLOATING CTA ===== */}
      <View style={{
        position: 'absolute',
        bottom: 0, left: 0, right: 0,
        paddingHorizontal: 20, paddingTop: 16,
        paddingBottom: insets.bottom > 0 ? insets.bottom + 8 : 24,
        backgroundColor: theme.colors.surface,
        borderTopWidth: 1, borderTopColor: theme.colors.borderLight,
      }}>
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={handleBook}
          style={{
            backgroundColor: theme.colors.ebene,
            paddingVertical: 18,
            borderRadius: theme.radius.pill,
            alignItems: 'center',
          }}
        >
          <Text style={{ color: '#FFFFFF', fontSize: 16, fontWeight: 'bold', letterSpacing: 0.5 }}>
            Prendre RDV — dès {price}€
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
