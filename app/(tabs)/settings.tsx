import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

type SettingOption = {
  id: string;
  title: string;
  subtitle?: string;
  icon: keyof typeof Ionicons.glyphMap;
  route?: string;
  badge?: string;
};

export default function SettingsScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme];

  const configOptions: SettingOption[] = [
    {
      id: 'clinic',
      title: 'Información de la Clínica',
      subtitle: 'Nombre, dirección, contacto, horarios',
      icon: 'business',
      route: '/settings/clinic-info',
    },
    {
      id: 'treatments',
      title: 'Catálogo de Tratamientos',
      subtitle: 'Gestionar servicios y precios',
      icon: 'medical',
      route: '/settings/treatments',
      badge: '22',
    },
    {
      id: 'materials',
      title: 'Inventario de Materiales',
      subtitle: 'Control de stock y proveedores',
      icon: 'cube',
      route: '/settings/materials',
      badge: '15',
    },
    {
      id: 'packages',
      title: 'Paquetes y Promociones',
      subtitle: 'Ofertas especiales y combos',
      icon: 'gift',
      route: '/settings/packages',
      badge: '3',
    },
    {
      id: 'schedule',
      title: 'Horarios de Atención',
      subtitle: 'Configurar días y horas disponibles',
      icon: 'time',
      route: '/settings/schedule',
    },
    {
      id: 'dentists',
      title: 'Equipo Odontológico',
      subtitle: 'Dentistas, asistentes y especialidades',
      icon: 'people',
      route: '/settings/team',
    },
    {
      id: 'notifications',
      title: 'Recordatorios Automáticos',
      subtitle: 'SMS y email para pacientes',
      icon: 'notifications',
      route: '/settings/notifications',
    },
    {
      id: 'billing',
      title: 'Facturación y Pagos',
      subtitle: 'Métodos de pago y configuración fiscal',
      icon: 'card',
      route: '/settings/billing',
    },
  ];

  const generalOptions: SettingOption[] = [
    {
      id: 'backup',
      title: 'Respaldo de Datos',
      subtitle: 'Exportar e importar información',
      icon: 'cloud-download',
    },
    {
      id: 'security',
      title: 'Seguridad y Privacidad',
      subtitle: 'Contraseña, acceso y permisos',
      icon: 'shield-checkmark',
    },
    {
      id: 'about',
      title: 'Acerca de DentalPlus',
      subtitle: 'Versión 1.0.0',
      icon: 'information-circle',
    },
  ];

  const renderOption = (option: SettingOption) => (
    <Pressable
      key={option.id}
      style={[styles.optionCard, { backgroundColor: colors.card, borderColor: colors.border }]}
      onPress={() => option.route && router.push(option.route as any)}
    >
      <View style={[styles.iconContainer, { backgroundColor: colors.tint + '15' }]}>
        <Ionicons name={option.icon} size={24} color={colors.tint} />
      </View>
      <View style={styles.optionContent}>
        <View style={styles.optionHeader}>
          <Text style={[styles.optionTitle, { color: colors.text }]}>{option.title}</Text>
          {option.badge && (
            <View style={[styles.badge, { backgroundColor: colors.tint }]}>
              <Text style={styles.badgeText}>{option.badge}</Text>
            </View>
          )}
        </View>
        {option.subtitle && (
          <Text style={[styles.optionSubtitle, { color: colors.textSecondary }]}>
            {option.subtitle}
          </Text>
        )}
      </View>
      <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
    </Pressable>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView style={styles.content}>
        {/* Configuración de la Clínica */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
            CONFIGURACIÓN DE LA CLÍNICA
          </Text>
          {configOptions.map(renderOption)}
        </View>

        {/* General */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
            GENERAL
          </Text>
          {generalOptions.map(renderOption)}
        </View>

        {/* Info Box */}
        <View style={[styles.infoBox, { backgroundColor: colors.info + '15', borderColor: colors.info }]}>
          <Ionicons name="information-circle" size={20} color={colors.info} />
          <Text style={[styles.infoText, { color: colors.text }]}>
            Los cambios en la configuración se aplican inmediatamente en toda la aplicación.
          </Text>
        </View>

        <View style={styles.spacer} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 16,
    paddingTop: 16,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 12,
    marginLeft: 4,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 1,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  optionContent: {
    flex: 1,
  },
  optionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  optionSubtitle: {
    fontSize: 13,
    marginTop: 2,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  badgeText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600',
  },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    gap: 10,
    marginTop: 8,
  },
  infoText: {
    fontSize: 13,
    flex: 1,
    lineHeight: 18,
  },
  spacer: {
    height: 40,
  },
});
