import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  TextInput, KeyboardAvoidingView, Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  ChevronLeft, Plus, Trash2, Droplets, Clock,
  Scissors, CalendarClock, ChevronRight, Leaf,
} from 'lucide-react-native';
import { MotiView } from 'moti';
import * as Haptics from 'expo-haptics';

import { theme } from '@/constants/theme';

// ─── Types ────────────────────────────────────────────────────────────────────

type Frequence = 'jour' | 'semaine' | 'mois';

interface Conseil {
  id: string;
  type: 'huile' | 'soin' | 'entretien' | 'autre';
  titre: string;
  description: string;
  frequenceVal: string;
  frequenceUnit: Frequence;
}

// ─── Config ───────────────────────────────────────────────────────────────────

const TYPES_CONSEIL = [
  { key: 'huile' as const, label: 'Huile', icon: Droplets, color: '#C49A3C', bg: '#FDF5E6' },
  { key: 'soin' as const, label: 'Soin', icon: Leaf, color: theme.colors.success, bg: theme.colors.successLight },
  { key: 'entretien' as const, label: 'Entretien', icon: Scissors, color: theme.colors.brunDore, bg: theme.colors.ivoire },
  { key: 'autre' as const, label: 'Autre', icon: Clock, color: theme.colors.textSecondary, bg: theme.colors.creme },
];

const FREQUENCES: Frequence[] = ['jour', 'semaine', 'mois'];

// ─── Composant carte conseil ───────────────────────────────────────────────────

function ConseilCard({
  conseil,
  index,
  onUpdate,
  onDelete,
}: {
  conseil: Conseil;
  index: number;
  onUpdate: (id: string, field: keyof Conseil, value: string) => void;
  onDelete: (id: string) => void;
}) {
  const typeCfg = TYPES_CONSEIL.find(t => t.key === conseil.type) ?? TYPES_CONSEIL[3];
  const TypeIcon = typeCfg.icon;

  return (
    <MotiView
      from={{ opacity: 0, translateY: 8 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: 'timing', duration: 280, delay: index * 60 }}
      style={{
        backgroundColor: theme.colors.surface,
        borderRadius: theme.radius.md,
        borderWidth: 1.5,
        borderColor: theme.colors.borderLight,
        borderLeftWidth: 4,
        borderLeftColor: typeCfg.color,
        marginBottom: 14,
        overflow: 'hidden',
      }}
    >
      {/* Card header */}
      <View style={{
        flexDirection: 'row', alignItems: 'center',
        paddingHorizontal: 16, paddingVertical: 12,
        borderBottomWidth: 1, borderBottomColor: theme.colors.borderLight,
        backgroundColor: theme.colors.backgroundWarm,
      }}>
        {/* Type selector */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flex: 1 }}>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            {TYPES_CONSEIL.map(t => {
              const Icon = t.icon;
              const isSelected = conseil.type === t.key;
              return (
                <TouchableOpacity
                  key={t.key}
                  onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); onUpdate(conseil.id, 'type', t.key); }}
                  style={{
                    flexDirection: 'row', alignItems: 'center',
                    paddingHorizontal: 10, paddingVertical: 6,
                    borderRadius: theme.radius.pill,
                    backgroundColor: isSelected ? t.bg : 'transparent',
                    borderWidth: 1,
                    borderColor: isSelected ? t.color : theme.colors.borderLight,
                  }}
                >
                  <Icon size={12} color={isSelected ? t.color : theme.colors.textTertiary} />
                  <Text style={{
                    fontSize: 11, fontWeight: isSelected ? 'bold' : '500',
                    color: isSelected ? t.color : theme.colors.textTertiary,
                    marginLeft: 4,
                  }}>
                    {t.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </ScrollView>
        <TouchableOpacity
          onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); onDelete(conseil.id); }}
          style={{ marginLeft: 12, padding: 4 }}
        >
          <Trash2 size={16} color={theme.colors.error} />
        </TouchableOpacity>
      </View>

      {/* Fields */}
      <View style={{ padding: 16, gap: 12 }}>
        <TextInput
          placeholder="Ex: Huile de coco vierge"
          placeholderTextColor={theme.colors.textDisabled}
          value={conseil.titre}
          onChangeText={v => onUpdate(conseil.id, 'titre', v)}
          style={{
            fontSize: 15, fontWeight: '600', color: theme.colors.ebene,
            borderBottomWidth: 1, borderBottomColor: theme.colors.borderLight,
            paddingBottom: 8,
          }}
        />
        <TextInput
          placeholder="Description, mode d'application…"
          placeholderTextColor={theme.colors.textDisabled}
          value={conseil.description}
          onChangeText={v => onUpdate(conseil.id, 'description', v)}
          multiline
          style={{
            fontSize: 14, color: theme.colors.textSecondary,
            lineHeight: 20, minHeight: 56,
          }}
        />

        {/* Fréquence */}
        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
          <Clock size={14} color={theme.colors.textTertiary} />
          <Text style={{ fontSize: 12, color: theme.colors.textTertiary, marginLeft: 6, marginRight: 10 }}>
            Fréquence :
          </Text>
          <TextInput
            keyboardType="numeric"
            placeholder="2"
            placeholderTextColor={theme.colors.textDisabled}
            value={conseil.frequenceVal}
            onChangeText={v => onUpdate(conseil.id, 'frequenceVal', v)}
            style={{
              width: 44, textAlign: 'center',
              fontSize: 14, fontWeight: 'bold', color: theme.colors.ebene,
              backgroundColor: theme.colors.ivoire,
              borderRadius: theme.radius.sm,
              paddingVertical: 6,
            }}
          />
          <Text style={{ fontSize: 12, color: theme.colors.textTertiary, marginHorizontal: 8 }}>fois par</Text>
          <View style={{ flexDirection: 'row', gap: 6 }}>
            {FREQUENCES.map(f => (
              <TouchableOpacity
                key={f}
                onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); onUpdate(conseil.id, 'frequenceUnit', f); }}
                style={{
                  paddingHorizontal: 10, paddingVertical: 6,
                  borderRadius: theme.radius.pill,
                  backgroundColor: conseil.frequenceUnit === f ? theme.colors.ebene : theme.colors.ivoire,
                }}
              >
                <Text style={{
                  fontSize: 11, fontWeight: 'bold',
                  color: conseil.frequenceUnit === f ? '#FFFFFF' : theme.colors.textTertiary,
                }}>
                  {f}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>
    </MotiView>
  );
}

// ─── Écran principal ──────────────────────────────────────────────────────────

export default function LocksOrdonnanceCreateScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { clientId, clientName } = useLocalSearchParams<{ clientId: string; clientName: string }>();

  const [introNote, setIntroNote] = useState('');
  const [conseils, setConseils] = useState<Conseil[]>([
    {
      id: '1',
      type: 'huile',
      titre: '',
      description: '',
      frequenceVal: '2',
      frequenceUnit: 'semaine',
    },
  ]);
  const [noteDefrisage, setNoteDefrisage] = useState('');

  function addConseil() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setConseils(prev => [
      ...prev,
      {
        id: Date.now().toString(),
        type: 'soin',
        titre: '',
        description: '',
        frequenceVal: '1',
        frequenceUnit: 'semaine',
      },
    ]);
  }

  function updateConseil(id: string, field: keyof Conseil, value: string) {
    setConseils(prev => prev.map(c => c.id === id ? { ...c, [field]: value } : c));
  }

  function deleteConseil(id: string) {
    setConseils(prev => prev.filter(c => c.id !== id));
  }

  function handleContinue() {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    router.push({
      pathname: '/locks-ordonnance-send',
      params: {
        clientId: clientId ?? '1',
        clientName: clientName ?? 'Client',
        ordonnanceData: JSON.stringify({ introNote, conseils, noteDefrisage }),
      },
    });
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={{ flex: 1, backgroundColor: theme.colors.backgroundWarm }}>

        {/* ── Header ── */}
        <View style={{
          paddingTop: insets.top + 8,
          paddingHorizontal: 16,
          paddingBottom: 16,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          backgroundColor: theme.colors.surface,
          borderBottomWidth: 1,
          borderBottomColor: theme.colors.borderLight,
        }}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={{
              width: 40, height: 40, borderRadius: 20,
              backgroundColor: theme.colors.backgroundWarm,
              alignItems: 'center', justifyContent: 'center',
              borderWidth: 1, borderColor: theme.colors.borderLight,
            }}
          >
            <ChevronLeft size={22} color={theme.colors.ebene} />
          </TouchableOpacity>

          <View style={{ alignItems: 'center' }}>
            <Text style={{ fontFamily: theme.typography.fontDisplay, fontSize: 17, color: theme.colors.ebene }}>
              Ordonnance de locks
            </Text>
            <Text style={{ fontSize: 12, color: theme.colors.textTertiary, marginTop: 2 }}>
              {clientName ?? 'Client'}
            </Text>
          </View>

          <View style={{ width: 40 }} />
        </View>

        {/* ── Stepper ── */}
        <View style={{
          flexDirection: 'row', alignItems: 'center',
          paddingHorizontal: 20, paddingVertical: 14,
          backgroundColor: theme.colors.surface,
          borderBottomWidth: 1, borderBottomColor: theme.colors.borderLight,
        }}>
          {[
            { n: '1', label: 'Conseils', active: true },
            { n: '2', label: 'Envoi', active: false },
          ].map((step, i) => (
            <React.Fragment key={step.n}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={{
                  width: 28, height: 28, borderRadius: 14,
                  backgroundColor: step.active ? theme.colors.ebene : theme.colors.creme,
                  alignItems: 'center', justifyContent: 'center',
                }}>
                  <Text style={{ fontSize: 13, fontWeight: 'bold', color: step.active ? '#FFFFFF' : theme.colors.textTertiary }}>
                    {step.n}
                  </Text>
                </View>
                <Text style={{
                  fontSize: 13, fontWeight: step.active ? 'bold' : '400',
                  color: step.active ? theme.colors.ebene : theme.colors.textTertiary,
                  marginLeft: 8,
                }}>
                  {step.label}
                </Text>
              </View>
              {i < 1 && (
                <ChevronRight size={16} color={theme.colors.borderMedium} style={{ marginHorizontal: 12 }} />
              )}
            </React.Fragment>
          ))}
        </View>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 20, paddingBottom: 140 }}
          keyboardShouldPersistTaps="handled"
        >

          {/* Note d'intro */}
          <MotiView
            from={{ opacity: 0, translateY: 8 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 300 }}
            style={{ marginBottom: 24 }}
          >
            <Text style={{ fontSize: 13, fontWeight: 'bold', color: theme.colors.textTertiary, letterSpacing: 0.5, marginBottom: 10 }}>
              MESSAGE PERSONNALISÉ
            </Text>
            <View style={{
              backgroundColor: theme.colors.surface,
              borderRadius: theme.radius.md,
              borderWidth: 1.5, borderColor: theme.colors.borderLight,
              padding: 16,
            }}>
              <TextInput
                placeholder="Ex: Suite à votre séance d'entretien, voici mes recommandations personnalisées pour maintenir vos locks en pleine santé…"
                placeholderTextColor={theme.colors.textDisabled}
                value={introNote}
                onChangeText={setIntroNote}
                multiline
                style={{
                  fontSize: 14, color: theme.colors.textSecondary,
                  lineHeight: 22, minHeight: 80,
                }}
              />
            </View>
          </MotiView>

          {/* Section conseils */}
          <View style={{ marginBottom: 10 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 14 }}>
              <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: theme.colors.success, marginRight: 8 }} />
              <Text style={{ fontSize: 13, fontWeight: 'bold', color: theme.colors.success, letterSpacing: 0.5 }}>
                RECOMMANDATIONS
              </Text>
            </View>

            {conseils.map((c, i) => (
              <ConseilCard
                key={c.id}
                conseil={c}
                index={i}
                onUpdate={updateConseil}
                onDelete={deleteConseil}
              />
            ))}

            <TouchableOpacity
              onPress={addConseil}
              style={{
                flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
                paddingVertical: 14,
                borderRadius: theme.radius.md,
                borderWidth: 1.5, borderColor: theme.colors.borderMedium,
                borderStyle: 'dashed',
                backgroundColor: 'transparent',
                marginTop: 4,
              }}
            >
              <Plus size={16} color={theme.colors.brunDore} />
              <Text style={{ fontSize: 14, fontWeight: '600', color: theme.colors.brunDore, marginLeft: 8 }}>
                Ajouter une recommandation
              </Text>
            </TouchableOpacity>
          </View>

          {/* Note démontage */}
          <View style={{ marginTop: 28 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 14 }}>
              <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: theme.colors.brunDore, marginRight: 8 }} />
              <Text style={{ fontSize: 13, fontWeight: 'bold', color: theme.colors.brunDore, letterSpacing: 0.5 }}>
                CONSEILS DÉMONTAGE / PROCHAINE SÉANCE
              </Text>
            </View>
            <View style={{
              backgroundColor: theme.colors.surface,
              borderRadius: theme.radius.md,
              borderWidth: 1.5, borderColor: theme.colors.borderLight,
              borderLeftWidth: 4, borderLeftColor: theme.colors.brunDore,
              padding: 16,
            }}>
              <TextInput
                placeholder="Ex: Ne pas défaire les locks avant 3 semaines. Pour le démontage, bien huiler les racines 48h avant…"
                placeholderTextColor={theme.colors.textDisabled}
                value={noteDefrisage}
                onChangeText={setNoteDefrisage}
                multiline
                style={{
                  fontSize: 14, color: theme.colors.textSecondary,
                  lineHeight: 22, minHeight: 80,
                }}
              />
            </View>
          </View>

        </ScrollView>

        {/* ── CTA ── */}
        <View style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          paddingBottom: insets.bottom + 16,
          paddingTop: 16, paddingHorizontal: 20,
          backgroundColor: theme.colors.surface,
          borderTopWidth: 1, borderTopColor: theme.colors.borderLight,
        }}>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={handleContinue}
            style={{
              backgroundColor: theme.colors.ebene,
              borderRadius: theme.radius.pill,
              paddingVertical: 16,
              flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
            }}
          >
            <CalendarClock size={18} color="#FFFFFF" />
            <Text style={{ color: '#FFFFFF', fontSize: 16, fontWeight: 'bold', marginLeft: 10 }}>
              Continuer — Envoi & RDV
            </Text>
            <ChevronRight size={18} color="rgba(255,255,255,0.6)" style={{ marginLeft: 6 }} />
          </TouchableOpacity>
        </View>

      </View>
    </KeyboardAvoidingView>
  );
}
