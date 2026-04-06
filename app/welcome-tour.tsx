import React, { useState, useRef } from 'react';
import {
  View, Text, TouchableOpacity, Dimensions,
  Modal, StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  Search, Calendar, ClipboardList, Heart, User,
  LayoutDashboard, Users, FileText, TrendingUp, PlusCircle,
  ArrowRight, X, Sparkles,
} from 'lucide-react-native';
import { MotiView, AnimatePresence } from 'moti';
import * as Haptics from 'expo-haptics';

import { theme } from '@/constants/theme';
import { useAuthStore } from '@/store/auth';

const { width, height } = Dimensions.get('window');

// ─── Types ────────────────────────────────────────────────────────────────────

interface TourStep {
  id: string;
  icon: any;
  color: string;
  bg: string;
  title: string;
  description: string;
  tag: string;
}

// ─── Contenu du tour ─────────────────────────────────────────────────────────

const CLIENT_STEPS: TourStep[] = [
  {
    id: '1',
    icon: Search,
    color: theme.colors.success,
    bg: theme.colors.successLight,
    tag: 'Découvrir',
    title: 'Trouvez votre locticien',
    description: 'Explorez des centaines de professionnels près de chez vous. Filtrez par spécialité, note, localisation ou disponibilité.',
  },
  {
    id: '2',
    icon: Calendar,
    color: theme.colors.brunDore,
    bg: theme.colors.ivoire,
    tag: 'Réserver',
    title: 'Réservez en quelques secondes',
    description: 'Prenez rendez-vous directement depuis le profil d\'un pro. Votre code de prestation arrive par notification le jour J.',
  },
  {
    id: '3',
    icon: ClipboardList,
    color: '#C49A3C',
    bg: '#FDF5E6',
    tag: 'Suivi',
    title: 'Vos ordonnances capillaires',
    description: 'Après chaque séance, votre pro vous envoie ses recommandations personnalisées : soins, huiles, fréquence d\'entretien.',
  },
  {
    id: '4',
    icon: Heart,
    color: theme.colors.error,
    bg: theme.colors.errorLight,
    tag: 'Favoris',
    title: 'Sauvegardez vos pros préférés',
    description: 'Ajoutez vos locticiens favoris pour les retrouver rapidement et ne jamais manquer leurs disponibilités.',
  },
  {
    id: '5',
    icon: User,
    color: theme.colors.ebene,
    bg: theme.colors.ivoire,
    tag: 'Profil',
    title: 'Votre espace personnel',
    description: 'Retrouvez tout ici : historique de RDV, paiements, ordonnances reçues et paramètres de votre compte.',
  },
];

const PRO_STEPS: TourStep[] = [
  {
    id: '1',
    icon: LayoutDashboard,
    color: theme.colors.success,
    bg: theme.colors.successLight,
    tag: 'Dashboard',
    title: 'Votre tableau de bord',
    description: 'Visualisez vos rendez-vous du jour, vos revenus hebdomadaires et les stats de votre activité en un coup d\'œil.',
  },
  {
    id: '2',
    icon: PlusCircle,
    color: theme.colors.brunDore,
    bg: theme.colors.ivoire,
    tag: 'Services',
    title: 'Créez vos prestations',
    description: 'Définissez vos services avec prix, durée et description. Ils apparaissent immédiatement sur votre profil public.',
  },
  {
    id: '3',
    icon: Users,
    color: '#C49A3C',
    bg: '#FDF5E6',
    tag: 'Clients',
    title: 'Gérez votre clientèle',
    description: 'Accédez à la fiche de chaque client : historique des séances, notes, ordonnances envoyées et préférences.',
  },
  {
    id: '4',
    icon: FileText,
    color: theme.colors.ebene,
    bg: theme.colors.ivoire,
    tag: 'Ordonnances',
    title: 'Envoyez des ordonnances',
    description: 'Après chaque prestation, rédigez des recommandations personnalisées et proposez un prochain RDV à votre client.',
  },
  {
    id: '5',
    icon: TrendingUp,
    color: theme.colors.success,
    bg: theme.colors.successLight,
    tag: 'Statistiques',
    title: 'Suivez votre croissance',
    description: 'Vues de profil, taux de conversion, revenus par semaine… Analysez vos performances pour développer votre activité.',
  },
];

// ─── Composant barre de progression ──────────────────────────────────────────

function ProgressDots({ total, current }: { total: number; current: number }) {
  return (
    <View style={{ flexDirection: 'row', gap: 6, alignItems: 'center' }}>
      {Array.from({ length: total }).map((_, i) => (
        <MotiView
          key={i}
          animate={{
            width: i === current ? 24 : 8,
            backgroundColor: i === current
              ? theme.colors.success
              : i < current
                ? theme.colors.brunDore + '60'
                : theme.colors.borderLight,
          }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          style={{ height: 8, borderRadius: 4 }}
        />
      ))}
    </View>
  );
}

// ─── Écran principal ──────────────────────────────────────────────────────────

export default function WelcomeTourScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { role, user, setHasSeenWelcomeTour } = useAuthStore();

  const steps = role === 'pro' ? PRO_STEPS : CLIENT_STEPS;
  const [currentStep, setCurrentStep] = useState(0);
  const step = steps[currentStep];
  const isLast = currentStep === steps.length - 1;

  function handleNext() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (isLast) {
      finishTour();
    } else {
      setCurrentStep(s => s + 1);
    }
  }

  function handleSkip() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    finishTour();
  }

  function finishTour() {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setHasSeenWelcomeTour();
    if (role === 'pro') {
      router.replace('/(pro)');
    } else {
      router.replace('/(tabs)');
    }
  }

  const firstName = user?.name?.split(' ')[0] ?? 'toi';

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.backgroundWarm }}>
      <StatusBar barStyle="dark-content" />

      {/* ── Header ── */}
      <View style={{
        paddingTop: insets.top + 16,
        paddingHorizontal: 24,
        paddingBottom: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <ProgressDots total={steps.length} current={currentStep} />
        <TouchableOpacity
          onPress={handleSkip}
          style={{
            paddingHorizontal: 14, paddingVertical: 7,
            borderRadius: theme.radius.pill,
            backgroundColor: theme.colors.ivoire,
            borderWidth: 1, borderColor: theme.colors.borderLight,
          }}
        >
          <Text style={{ fontSize: 13, fontWeight: '600', color: theme.colors.textSecondary }}>
            Passer
          </Text>
        </TouchableOpacity>
      </View>

      {/* ── Zone centrale ── */}
      <View style={{ flex: 1, justifyContent: 'center', paddingHorizontal: 24 }}>

        {/* Message de bienvenue (step 0 uniquement) */}
        <AnimatePresence>
          {currentStep === 0 && (
            <MotiView
              from={{ opacity: 0, translateY: -10 }}
              animate={{ opacity: 1, translateY: 0 }}
              exit={{ opacity: 0, translateY: -10 }}
              transition={{ type: 'timing', duration: 350 }}
              style={{ marginBottom: 32 }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <Sparkles size={18} color={theme.colors.brunDore} />
                <Text style={{
                  fontSize: 13, fontWeight: 'bold',
                  color: theme.colors.brunDore, letterSpacing: 0.5,
                }}>
                  BIENVENUE SUR LOCKSTUDIO
                </Text>
              </View>
              <Text style={{
                fontFamily: theme.typography.fontAccent,
                fontSize: 26, color: theme.colors.ebene, lineHeight: 34,
              }}>
                Bonjour {firstName},{'\n'}voici comment ça marche 👋
              </Text>
            </MotiView>
          )}
        </AnimatePresence>

        {/* ── Carte de la feature ── */}
        <AnimatePresence exitBeforeEnter>
          <MotiView
            key={step.id}
            from={{ opacity: 0, translateX: 30, scale: 0.96 }}
            animate={{ opacity: 1, translateX: 0, scale: 1 }}
            exit={{ opacity: 0, translateX: -30, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 280, damping: 22 }}
          >
            <View style={{
              backgroundColor: theme.colors.surface,
              borderRadius: theme.radius.xl,
              borderWidth: 2,
              borderColor: step.color + '30',
              overflow: 'hidden',
              shadowColor: step.color,
              shadowOffset: { width: 0, height: 8 },
              shadowOpacity: 0.12,
              shadowRadius: 24,
              elevation: 8,
            }}>

              {/* Bande colorée top */}
              <View style={{
                backgroundColor: step.bg,
                paddingHorizontal: 24,
                paddingTop: 32,
                paddingBottom: 28,
                alignItems: 'center',
              }}>
                {/* Tag */}
                <View style={{
                  paddingHorizontal: 12, paddingVertical: 5,
                  backgroundColor: step.color + '18',
                  borderRadius: theme.radius.pill,
                  borderWidth: 1, borderColor: step.color + '30',
                  marginBottom: 20,
                }}>
                  <Text style={{ fontSize: 11, fontWeight: 'bold', color: step.color, letterSpacing: 0.8 }}>
                    {step.tag.toUpperCase()}
                  </Text>
                </View>

                {/* Icône grande */}
                <View style={{
                  width: 80, height: 80, borderRadius: 40,
                  backgroundColor: step.color,
                  alignItems: 'center', justifyContent: 'center',
                  shadowColor: step.color,
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.35,
                  shadowRadius: 12,
                  elevation: 6,
                }}>
                  <step.icon size={36} color="#FFFFFF" strokeWidth={1.8} />
                </View>

                {/* Compteur */}
                <Text style={{
                  fontSize: 12, color: step.color + '80',
                  fontWeight: 'bold', marginTop: 16, letterSpacing: 0.5,
                }}>
                  {currentStep + 1} / {steps.length}
                </Text>
              </View>

              {/* Contenu */}
              <View style={{ padding: 24 }}>
                <Text style={{
                  fontFamily: theme.typography.fontDisplay,
                  fontSize: 22, color: theme.colors.ebene,
                  marginBottom: 12, lineHeight: 30,
                }}>
                  {step.title}
                </Text>
                <Text style={{
                  fontSize: 15, color: theme.colors.textSecondary,
                  lineHeight: 24,
                }}>
                  {step.description}
                </Text>
              </View>

            </View>
          </MotiView>
        </AnimatePresence>

      </View>

      {/* ── Bouton suivant / terminer ── */}
      <View style={{
        paddingHorizontal: 24,
        paddingBottom: insets.bottom + 20,
        paddingTop: 16,
      }}>

        {/* Navigation latérale (points cliquables) */}
        {currentStep > 0 && (
          <MotiView
            from={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ type: 'timing', duration: 200 }}
            style={{ flexDirection: 'row', justifyContent: 'center', marginBottom: 16, gap: 6 }}
          >
            {steps.map((_, i) => (
              <TouchableOpacity
                key={i}
                onPress={() => {
                  Haptics.selectionAsync();
                  setCurrentStep(i);
                }}
                style={{
                  width: i === currentStep ? 28 : 10,
                  height: 10, borderRadius: 5,
                  backgroundColor: i === currentStep
                    ? theme.colors.success
                    : theme.colors.borderLight,
                }}
              />
            ))}
          </MotiView>
        )}

        <TouchableOpacity
          activeOpacity={0.88}
          onPress={handleNext}
          style={{
            backgroundColor: isLast ? theme.colors.ebene : theme.colors.success,
            paddingVertical: 18,
            borderRadius: theme.radius.pill,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
          }}
        >
          <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#FFFFFF' }}>
            {isLast ? 'Commencer l\'aventure' : 'Suivant'}
          </Text>
          {!isLast && <ArrowRight size={18} color="#FFFFFF" />}
          {isLast && <Sparkles size={18} color={theme.colors.brunDore} />}
        </TouchableOpacity>

      </View>

    </View>
  );
}
