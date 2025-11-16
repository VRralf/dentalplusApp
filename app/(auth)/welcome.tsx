import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function WelcomeScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Logo/Brand Section */}
      <View style={styles.brandSection}>
        <View style={[styles.logoCircle, { backgroundColor: colors.tint + '20' }]}>
          <Ionicons name="medical" size={60} color={colors.tint} />
        </View>
        <Text style={[styles.brandName, { color: colors.text }]}>DentalPlus</Text>
        <Text style={[styles.tagline, { color: colors.textSecondary }]}>
          Tu clínica dental en la palma de tu mano
        </Text>
      </View>

      {/* Features Grid */}
      <View style={styles.featuresGrid}>
        <View style={styles.featureRow}>
          <View style={[styles.featureItem, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Ionicons name="calendar" size={28} color={colors.tint} />
            <Text style={[styles.featureText, { color: colors.text }]}>Agenda</Text>
          </View>
          <View style={[styles.featureItem, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Ionicons name="people" size={28} color={colors.tint} />
            <Text style={[styles.featureText, { color: colors.text }]}>Pacientes</Text>
          </View>
        </View>
        <View style={styles.featureRow}>
          <View style={[styles.featureItem, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Ionicons name="medkit" size={28} color={colors.tint} />
            <Text style={[styles.featureText, { color: colors.text }]}>Tratamientos</Text>
          </View>
          <View style={[styles.featureItem, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Ionicons name="card" size={28} color={colors.tint} />
            <Text style={[styles.featureText, { color: colors.text }]}>Pagos</Text>
          </View>
        </View>
      </View>

      {/* Bottom Section */}
      <View style={styles.bottomSection}>
        <Pressable
          style={[styles.primaryButton, { backgroundColor: colors.tint }]}
          onPress={() => router.push('/(auth)/onboarding')}
        >
          <Text style={styles.primaryButtonText}>Registrar mi Clínica</Text>
          <Ionicons name="arrow-forward" size={20} color="#FFF" />
        </Pressable>

        <Pressable
          style={[styles.secondaryButton, { borderColor: colors.border, backgroundColor: colors.card }]}
          onPress={() => router.push('/(auth)/login')}
        >
          <Ionicons name="log-in" size={20} color={colors.tint} />
          <Text style={[styles.secondaryButtonText, { color: colors.tint }]}>
            Mi clínica ya está registrada
          </Text>
        </Pressable>

        <Text style={[styles.footerText, { color: colors.textSecondary }]}>
          Gestión profesional para tu clínica dental
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    paddingTop: 80,
  },
  brandSection: {
    alignItems: 'center',
    marginBottom: 60,
  },
  logoCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  brandName: {
    fontSize: 42,
    fontWeight: '800',
    marginBottom: 8,
    letterSpacing: -1,
  },
  tagline: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 20,
  },
  featuresGrid: {
    marginBottom: 60,
    gap: 16,
  },
  featureRow: {
    flexDirection: 'row',
    gap: 16,
  },
  featureItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    borderRadius: 20,
    borderWidth: 1,
    gap: 8,
  },
  featureText: {
    fontSize: 13,
    fontWeight: '600',
  },
  bottomSection: {
    marginTop: 'auto',
    gap: 12,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    paddingHorizontal: 24,
    borderRadius: 16,
    gap: 8,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 16,
    borderWidth: 2,
    gap: 8,
  },
  secondaryButtonText: {
    fontSize: 15,
    fontWeight: '600',
  },
  footerText: {
    fontSize: 13,
    textAlign: 'center',
    marginTop: 8,
  },
});
