import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { 
  ChevronLeft, ChevronDown, ChevronUp, 
  MessageCircle, Mail, Phone, FileText, ExternalLink
} from 'lucide-react-native';
import { MotiView } from 'moti';
import * as Haptics from 'expo-haptics';

import { theme } from '@/constants/theme';

const FAQ_ITEMS = [
  {
    id: '1',
    question: 'Comment prendre rendez-vous avec un locticien ?',
    answer: 'Depuis l\'onglet Explorer, trouvez un locticien près de chez vous, consultez son profil, puis appuyez sur "Prendre RDV". Choisissez la prestation, la date et l\'heure qui vous conviennent, et confirmez votre demande.',
  },
  {
    id: '2',
    question: 'Puis-je annuler un rendez-vous ?',
    answer: 'Oui, vous pouvez annuler un rendez-vous depuis l\'onglet "Mes RDV" en appuyant sur le rendez-vous concerné. L\'annulation doit être faite au moins 24h avant l\'heure prévue.',
  },
  {
    id: '3',
    question: 'Comment fonctionne le paiement ?',
    answer: 'Actuellement, le règlement se fait directement avec le professionnel après la prestation. Le paiement en ligne avec acompte sera disponible dans une prochaine version.',
  },
  {
    id: '4',
    question: 'Comment devenir locticien sur LockStudio ?',
    answer: 'Créez un compte professionnel depuis l\'écran d\'inscription. Remplissez votre profil (bio, spécialités, tarifs, portfolio) et vous apparaîtrez automatiquement dans les résultats de recherche.',
  },
  {
    id: '5',
    question: 'L\'application est-elle gratuite ?',
    answer: 'L\'application est entièrement gratuite pour les clients. Les professionnels bénéficient d\'un essai gratuit de 14 jours, suivi d\'un abonnement mensuel (à partir de 29,90€/mois).',
  },
];

const CONTACT_OPTIONS = [
  { id: 'email', icon: Mail, label: 'Email', value: 'support@lockstudio.io', action: () => Linking.openURL('mailto:support@lockstudio.io') },
  { id: 'phone', icon: Phone, label: 'Téléphone', value: '01 23 45 67 89', action: () => Linking.openURL('tel:+33123456789') },
  { id: 'chat', icon: MessageCircle, label: 'Chat en direct', value: 'Disponible 9h-18h', action: () => {} },
];

export default function HelpScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  const toggleFaq = (id: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setOpenFaqId(openFaqId === id ? null : id);
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.backgroundWarm }}>
      {/* Header */}
      <View style={{
        paddingTop: insets.top + 8, paddingHorizontal: 16, paddingBottom: 16,
        flexDirection: 'row', alignItems: 'center',
        backgroundColor: theme.colors.backgroundWarm,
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
          Aide & Support
        </Text>
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20, paddingBottom: 120 }}>
        
        {/* FAQ */}
        <MotiView
          from={{ opacity: 0, translateY: 10 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 350 }}
        >
          <Text style={{ fontFamily: theme.typography.fontDisplay, fontSize: 20, color: theme.colors.ebene, marginBottom: 16 }}>
            Questions fréquentes
          </Text>

          <View style={{
            backgroundColor: theme.colors.surface,
            borderRadius: theme.radius.lg,
            borderWidth: 1.5, borderColor: theme.colors.borderLight,
            overflow: 'hidden',
          }}>
            {FAQ_ITEMS.map((faq, index) => {
              const isOpen = openFaqId === faq.id;
              return (
                <View key={faq.id}>
                  <TouchableOpacity
                    activeOpacity={0.7}
                    onPress={() => toggleFaq(faq.id)}
                    style={{
                      flexDirection: 'row', alignItems: 'center',
                      paddingVertical: 16, paddingHorizontal: 20,
                      borderBottomWidth: index < FAQ_ITEMS.length - 1 ? 1 : 0,
                      borderBottomColor: theme.colors.borderLight,
                    }}
                  >
                    <Text style={{ flex: 1, fontSize: 14, fontWeight: '600', color: theme.colors.ebene, lineHeight: 20 }}>
                      {faq.question}
                    </Text>
                    {isOpen ? (
                      <ChevronUp size={18} color={theme.colors.brunDore} />
                    ) : (
                      <ChevronDown size={18} color={theme.colors.textDisabled} />
                    )}
                  </TouchableOpacity>
                  
                  {isOpen && (
                    <MotiView
                      from={{ opacity: 0, translateY: -5 }}
                      animate={{ opacity: 1, translateY: 0 }}
                      transition={{ type: 'timing', duration: 250 }}
                    >
                      <View style={{
                        paddingHorizontal: 20, paddingBottom: 16, paddingTop: 0,
                        backgroundColor: theme.colors.ivoire,
                      }}>
                        <Text style={{ fontSize: 14, color: theme.colors.textSecondary, lineHeight: 22 }}>
                          {faq.answer}
                        </Text>
                      </View>
                    </MotiView>
                  )}
                </View>
              );
            })}
          </View>
        </MotiView>

        {/* Contact */}
        <MotiView
          from={{ opacity: 0, translateY: 10 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 350, delay: 200 }}
        >
          <Text style={{ fontFamily: theme.typography.fontDisplay, fontSize: 20, color: theme.colors.ebene, marginTop: 32, marginBottom: 16 }}>
            Nous contacter
          </Text>

          {CONTACT_OPTIONS.map((opt) => (
            <TouchableOpacity
              key={opt.id}
              activeOpacity={0.8}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                opt.action();
              }}
              style={{
                flexDirection: 'row', alignItems: 'center',
                backgroundColor: theme.colors.surface,
                borderRadius: theme.radius.md,
                padding: 16, marginBottom: 12,
                borderWidth: 1.5, borderColor: theme.colors.borderLight,
              }}
            >
              <View style={{
                width: 44, height: 44, borderRadius: 22,
                backgroundColor: theme.colors.ivoire,
                alignItems: 'center', justifyContent: 'center',
              }}>
                <opt.icon size={20} color={theme.colors.brunDore} />
              </View>
              <View style={{ flex: 1, marginLeft: 14 }}>
                <Text style={{ fontSize: 15, fontWeight: '600', color: theme.colors.ebene }}>{opt.label}</Text>
                <Text style={{ fontSize: 13, color: theme.colors.textTertiary, marginTop: 2 }}>{opt.value}</Text>
              </View>
              <ExternalLink size={16} color={theme.colors.textDisabled} />
            </TouchableOpacity>
          ))}
        </MotiView>

        {/* Legal */}
        <MotiView
          from={{ opacity: 0, translateY: 10 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 350, delay: 350 }}
        >
          <Text style={{ fontFamily: theme.typography.fontDisplay, fontSize: 20, color: theme.colors.ebene, marginTop: 32, marginBottom: 16 }}>
            Informations légales
          </Text>

          {[
            { label: 'Conditions générales d\'utilisation', icon: FileText },
            { label: 'Politique de confidentialité', icon: FileText },
            { label: 'Mentions légales', icon: FileText },
          ].map((item) => (
            <TouchableOpacity
              key={item.label}
              activeOpacity={0.8}
              style={{
                flexDirection: 'row', alignItems: 'center',
                backgroundColor: theme.colors.surface,
                borderRadius: theme.radius.md,
                padding: 16, marginBottom: 10,
                borderWidth: 1, borderColor: theme.colors.borderLight,
              }}
            >
              <item.icon size={18} color={theme.colors.textTertiary} />
              <Text style={{ flex: 1, fontSize: 14, color: theme.colors.textSecondary, marginLeft: 12 }}>
                {item.label}
              </Text>
              <ChevronLeft size={16} color={theme.colors.textDisabled} style={{ transform: [{ rotate: '180deg' }] }} />
            </TouchableOpacity>
          ))}
        </MotiView>

      </ScrollView>
    </View>
  );
}
