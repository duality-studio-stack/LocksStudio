import React, { useState, useRef } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, Alert, Animated } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { 
  ChevronLeft, Type, FileText, Euro, Clock, 
  Tag, Image as ImageIcon, Check, Plus, X, Sparkles
} from 'lucide-react-native';
import { MotiView } from 'moti';
import * as Haptics from 'expo-haptics';

import { theme } from '@/constants/theme';

const CATEGORIES = [
  'Départ de locks', 'Entretien', 'Soin détox', 'Coloration',
  'Réparation', 'Micro locks', 'Sisterlocks', 'Freeform',
  'Styling', 'Consultation',
];

export default function CreateServiceScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [priceMax, setPriceMax] = useState('');
  const [duration, setDuration] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [includes, setIncludes] = useState<string[]>([]);
  const [newInclude, setNewInclude] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  // Success animation values
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;
  const checkScale = useRef(new Animated.Value(0)).current;

  const addInclude = () => {
    if (newInclude.trim()) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      setIncludes([...includes, newInclude.trim()]);
      setNewInclude('');
    }
  };

  const removeInclude = (index: number) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setIncludes(includes.filter((_, i) => i !== index));
  };

  const isValid = name.trim() && price.trim() && duration.trim() && selectedCategory;

  const handleCreate = () => {
    if (!isValid) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      Alert.alert('Champs requis', 'Veuillez remplir le nom, le prix, la durée et choisir une catégorie.');
      return;
    }

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setShowSuccess(true);

    // Animate success overlay
    Animated.sequence([
      Animated.parallel([
        Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true, tension: 50, friction: 7 }),
        Animated.timing(opacityAnim, { toValue: 1, useNativeDriver: true, duration: 300 }),
      ]),
      Animated.spring(checkScale, { toValue: 1, useNativeDriver: true, tension: 100, friction: 6, delay: 200 }),
    ]).start();

    // Auto dismiss after 2.5s
    setTimeout(() => {
      router.back();
    }, 2500);
  };

  // ─── FIELD COMPONENT ──────────────────
  const Field = ({ 
    label, icon: Icon, value, onChange, placeholder, multiline, keyboardType, suffix 
  }: { 
    label: string; icon: any; value: string; onChange: (t: string) => void; 
    placeholder: string; multiline?: boolean; keyboardType?: any; suffix?: string;
  }) => (
    <View style={{ marginBottom: 18 }}>
      <Text style={{ fontSize: 12, fontWeight: 'bold', color: theme.colors.textTertiary, marginBottom: 8, letterSpacing: 0.3 }}>
        {label}
      </Text>
      <View style={{
        flexDirection: 'row', alignItems: multiline ? 'flex-start' : 'center',
        backgroundColor: theme.colors.surface,
        borderWidth: 1.5, borderColor: theme.colors.borderLight,
        borderRadius: theme.radius.md,
        paddingHorizontal: 14, paddingVertical: multiline ? 14 : 0,
      }}>
        <Icon size={18} color={theme.colors.textTertiary} style={multiline ? { marginTop: 2 } : {}} />
        <TextInput
          value={value}
          onChangeText={onChange}
          placeholder={placeholder}
          placeholderTextColor={theme.colors.textDisabled}
          multiline={multiline}
          numberOfLines={multiline ? 4 : 1}
          keyboardType={keyboardType}
          style={{
            flex: 1, marginLeft: 12, fontSize: 15, color: theme.colors.ebene,
            paddingVertical: multiline ? 0 : 16,
            textAlignVertical: multiline ? 'top' : 'center',
            minHeight: multiline ? 90 : undefined,
          }}
        />
        {suffix && (
          <Text style={{ fontSize: 14, color: theme.colors.textTertiary, fontWeight: '600' }}>{suffix}</Text>
        )}
      </View>
    </View>
  );

  if (showSuccess) {
    return (
      <View style={{ flex: 1, backgroundColor: theme.colors.backgroundWarm, justifyContent: 'center', alignItems: 'center' }}>
        <Animated.View style={{
          opacity: opacityAnim,
          transform: [{ scale: scaleAnim }],
          alignItems: 'center',
        }}>
          {/* Success circle */}
          <Animated.View style={{
            width: 120, height: 120, borderRadius: 60,
            backgroundColor: theme.colors.success,
            alignItems: 'center', justifyContent: 'center',
            marginBottom: 28,
            transform: [{ scale: checkScale }],
            shadowColor: theme.colors.success, shadowOffset: { width: 0, height: 8 },
            shadowOpacity: 0.3, shadowRadius: 20,
          }}>
            <Check size={56} color="#FFFFFF" strokeWidth={3} />
          </Animated.View>

          <Text style={{ fontFamily: theme.typography.fontAccent, fontSize: 26, color: theme.colors.ebene, marginBottom: 8 }}>
            Service créé !
          </Text>
          <Text style={{ fontSize: 15, color: theme.colors.textSecondary, textAlign: 'center', paddingHorizontal: 40, lineHeight: 22 }}>
            « {name} » est maintenant visible par vos clients.
          </Text>

          {/* Summary card */}
          <View style={{
            marginTop: 28, width: '85%',
            backgroundColor: theme.colors.surface,
            borderRadius: theme.radius.md,
            padding: 20, borderWidth: 1, borderColor: theme.colors.borderLight,
          }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
              <Text style={{ fontSize: 14, color: theme.colors.textTertiary }}>Catégorie</Text>
              <Text style={{ fontSize: 14, fontWeight: '600', color: theme.colors.ebene }}>{selectedCategory}</Text>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
              <Text style={{ fontSize: 14, color: theme.colors.textTertiary }}>Prix</Text>
              <Text style={{ fontSize: 14, fontWeight: '600', color: theme.colors.success }}>
                {price}€{priceMax ? ` — ${priceMax}€` : ''}
              </Text>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={{ fontSize: 14, color: theme.colors.textTertiary }}>Durée</Text>
              <Text style={{ fontSize: 14, fontWeight: '600', color: theme.colors.ebene }}>{duration}</Text>
            </View>
          </View>
        </Animated.View>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.backgroundWarm }}>
      {/* Header */}
      <View style={{
        paddingTop: insets.top + 8, paddingHorizontal: 16, paddingBottom: 16,
        flexDirection: 'row', alignItems: 'center',
      }}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={{
            width: 40, height: 40, borderRadius: 20,
            backgroundColor: theme.colors.surface,
            alignItems: 'center', justifyContent: 'center',
            borderWidth: 1, borderColor: theme.colors.borderLight,
          }}
        >
          <ChevronLeft size={22} color={theme.colors.ebene} />
        </TouchableOpacity>
        <Text style={{ fontFamily: theme.typography.fontDisplay, fontSize: 18, color: theme.colors.ebene, marginLeft: 14 }}>
          Nouveau service
        </Text>
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 140 }} keyboardShouldPersistTaps="handled">
        
        {/* Section: Info de base */}
        <MotiView
          from={{ opacity: 0, translateY: 10 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 350 }}
        >
          <View style={{
            backgroundColor: theme.colors.ebene,
            borderRadius: theme.radius.md,
            paddingVertical: 12, paddingHorizontal: 20,
            marginBottom: 18,
          }}>
            <Text style={{ fontSize: 13, fontWeight: 'bold', color: theme.colors.success, letterSpacing: 0.5 }}>
              INFORMATIONS DU SERVICE
            </Text>
          </View>

          <Field icon={Type} label="NOM DU SERVICE *" value={name} onChange={setName} placeholder="Ex: Entretien racines" />
          <Field icon={FileText} label="DESCRIPTION" value={description} onChange={setDescription} placeholder="Décrivez votre prestation en détail..." multiline />
        </MotiView>

        {/* Section: Tarification */}
        <MotiView
          from={{ opacity: 0, translateY: 10 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 350, delay: 150 }}
        >
          <View style={{
            backgroundColor: theme.colors.ebene,
            borderRadius: theme.radius.md,
            paddingVertical: 12, paddingHorizontal: 20,
            marginBottom: 18,
          }}>
            <Text style={{ fontSize: 13, fontWeight: 'bold', color: theme.colors.success, letterSpacing: 0.5 }}>
              TARIFICATION
            </Text>
          </View>

          <View style={{ flexDirection: 'row', gap: 12 }}>
            <View style={{ flex: 1 }}>
              <Field icon={Euro} label="PRIX MIN *" value={price} onChange={setPrice} placeholder="50" keyboardType="numeric" suffix="€" />
            </View>
            <View style={{ flex: 1 }}>
              <Field icon={Euro} label="PRIX MAX" value={priceMax} onChange={setPriceMax} placeholder="80" keyboardType="numeric" suffix="€" />
            </View>
          </View>
          <Field icon={Clock} label="DURÉE *" value={duration} onChange={setDuration} placeholder="Ex: 1h30 — 2h" />
        </MotiView>

        {/* Section: Catégorie */}
        <MotiView
          from={{ opacity: 0, translateY: 10 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 350, delay: 300 }}
        >
          <View style={{
            backgroundColor: theme.colors.ebene,
            borderRadius: theme.radius.md,
            paddingVertical: 12, paddingHorizontal: 20,
            marginBottom: 14,
          }}>
            <Text style={{ fontSize: 13, fontWeight: 'bold', color: theme.colors.success, letterSpacing: 0.5 }}>
              CATÉGORIE *
            </Text>
          </View>

          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}>
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <TouchableOpacity
                  key={cat}
                  onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); setSelectedCategory(cat); }}
                  style={{
                    paddingHorizontal: 14, paddingVertical: 10,
                    borderRadius: theme.radius.pill,
                    backgroundColor: isSelected ? theme.colors.success : theme.colors.surface,
                    borderWidth: 1.5,
                    borderColor: isSelected ? theme.colors.success : theme.colors.borderLight,
                  }}
                >
                  <Text style={{
                    fontSize: 13, fontWeight: '600',
                    color: isSelected ? '#FFFFFF' : theme.colors.textSecondary,
                  }}>
                    {cat}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </MotiView>

        {/* Section: Ce qui est inclus */}
        <MotiView
          from={{ opacity: 0, translateY: 10 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 350, delay: 400 }}
        >
          <View style={{
            backgroundColor: theme.colors.ebene,
            borderRadius: theme.radius.md,
            paddingVertical: 12, paddingHorizontal: 20,
            marginBottom: 14,
          }}>
            <Text style={{ fontSize: 13, fontWeight: 'bold', color: theme.colors.success, letterSpacing: 0.5 }}>
              CE QUI EST INCLUS
            </Text>
          </View>

          {/* Items list */}
          {includes.map((item, i) => (
            <MotiView
              key={`${item}-${i}`}
              from={{ opacity: 0, translateX: -10 }}
              animate={{ opacity: 1, translateX: 0 }}
              transition={{ type: 'timing', duration: 250 }}
              style={{
                flexDirection: 'row', alignItems: 'center',
                backgroundColor: theme.colors.surface,
                borderRadius: theme.radius.sm,
                paddingVertical: 12, paddingHorizontal: 14,
                marginBottom: 8,
                borderWidth: 1, borderColor: theme.colors.borderLight,
              }}
            >
              <View style={{
                width: 22, height: 22, borderRadius: 11,
                backgroundColor: theme.colors.successLight,
                alignItems: 'center', justifyContent: 'center', marginRight: 10,
              }}>
                <Check size={12} color={theme.colors.success} strokeWidth={3} />
              </View>
              <Text style={{ flex: 1, fontSize: 14, color: theme.colors.ebene }}>{item}</Text>
              <TouchableOpacity onPress={() => removeInclude(i)}>
                <X size={16} color={theme.colors.textDisabled} />
              </TouchableOpacity>
            </MotiView>
          ))}

          {/* Add new include */}
          <View style={{
            flexDirection: 'row', alignItems: 'center',
            backgroundColor: theme.colors.surface,
            borderWidth: 1.5, borderColor: theme.colors.borderLight,
            borderRadius: theme.radius.md,
            paddingLeft: 14, marginBottom: 6,
            borderStyle: 'dashed',
          }}>
            <Plus size={16} color={theme.colors.textTertiary} />
            <TextInput
              value={newInclude}
              onChangeText={setNewInclude}
              placeholder="Ajouter un élément inclus..."
              placeholderTextColor={theme.colors.textDisabled}
              onSubmitEditing={addInclude}
              returnKeyType="done"
              style={{ flex: 1, paddingVertical: 14, marginLeft: 10, fontSize: 14, color: theme.colors.ebene }}
            />
            {newInclude.trim() ? (
              <TouchableOpacity
                onPress={addInclude}
                style={{
                  paddingHorizontal: 14, paddingVertical: 14,
                }}
              >
                <Text style={{ fontSize: 13, fontWeight: 'bold', color: theme.colors.success }}>Ajouter</Text>
              </TouchableOpacity>
            ) : null}
          </View>
        </MotiView>

      </ScrollView>

      {/* ═══ FLOATING CREATE BUTTON ═══ */}
      <View style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        paddingHorizontal: 20, paddingTop: 16,
        paddingBottom: insets.bottom > 0 ? insets.bottom + 8 : 24,
        backgroundColor: theme.colors.surface,
        borderTopWidth: 1, borderTopColor: theme.colors.borderLight,
      }}>
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={handleCreate}
          style={{
            backgroundColor: isValid ? theme.colors.success : theme.colors.borderMedium,
            paddingVertical: 18,
            borderRadius: theme.radius.pill,
            alignItems: 'center',
            flexDirection: 'row', justifyContent: 'center',
          }}
        >
          <Sparkles size={18} color="#FFFFFF" style={{ marginRight: 8 }} />
          <Text style={{ color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' }}>
            Créer le service
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
