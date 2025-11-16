import { Colors } from '@/constants/Colors';
import { clinicInfo } from '@/data/clinicConfig';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

type UserRole = 'doctor' | 'assistant' | 'secretary';

type User = {
  id: string;
  name: string;
  role: UserRole;
  specialty?: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
};

const dummyUsers: User[] = [
  {
    id: 'd1',
    name: 'Dra. Daniela Ramírez',
    role: 'doctor',
    specialty: 'Odontología General',
    icon: 'medkit',
    color: '#00A896',
  },
  {
    id: 'd2',
    name: 'Dr. Martín Fernández',
    role: 'doctor',
    specialty: 'Endodoncia',
    icon: 'medkit',
    color: '#00A896',
  },
  {
    id: 'd3',
    name: 'Dra. Lucía Torres',
    role: 'doctor',
    specialty: 'Ortodoncia',
    icon: 'medkit',
    color: '#00A896',
  },
  {
    id: 'a1',
    name: 'María González',
    role: 'assistant',
    specialty: 'Asistente Dental',
    icon: 'person',
    color: '#3AAFA9',
  },
  {
    id: 's1',
    name: 'Florencia Martínez',
    role: 'secretary',
    specialty: 'Secretaria / Recepción',
    icon: 'calendar',
    color: '#05B589',
  },
];

const getRoleLabel = (role: UserRole): string => {
  const labels = {
    doctor: 'Odontólogo/a',
    assistant: 'Asistente',
    secretary: 'Secretaria',
  };
  return labels[role];
};

export default function SelectUserScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme];

  const handleSelectUser = (user: User) => {
    // Aquí podrías guardar el usuario seleccionado en AsyncStorage o Context
    // Por ahora solo navegamos
    router.replace('/(tabs)');
  };

  const doctors = dummyUsers.filter(u => u.role === 'doctor');
  const assistants = dummyUsers.filter(u => u.role === 'assistant');
  const secretaries = dummyUsers.filter(u => u.role === 'secretary');

  const renderUserCard = (user: User) => (
    <Pressable
      key={user.id}
      style={[styles.userCard, { backgroundColor: colors.card, borderColor: colors.border }]}
      onPress={() => handleSelectUser(user)}
    >
      <View style={[styles.iconContainer, { backgroundColor: user.color + '20' }]}>
        <Ionicons name={user.icon} size={32} color={user.color} />
      </View>
      <View style={styles.userInfo}>
        <Text style={[styles.userName, { color: colors.text }]}>{user.name}</Text>
        <Text style={[styles.userRole, { color: colors.textSecondary }]}>
          {user.specialty}
        </Text>
      </View>
      <Ionicons name="chevron-forward" size={24} color={colors.textSecondary} />
    </Pressable>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>
          Bienvenido a {clinicInfo.name}
        </Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Selecciona tu perfil para continuar
        </Text>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.scrollContent}>
        {/* Odontólogos */}
        <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>ODONTÓLOGOS</Text>
        {doctors.map(renderUserCard)}

        {/* Asistentes */}
        {assistants.length > 0 && (
          <>
            <Text style={[styles.sectionTitle, { color: colors.textSecondary, marginTop: 24 }]}>
              ASISTENTES
            </Text>
            {assistants.map(renderUserCard)}
          </>
        )}

        {/* Secretarias */}
        {secretaries.length > 0 && (
          <>
            <Text style={[styles.sectionTitle, { color: colors.textSecondary, marginTop: 24 }]}>
              SECRETARIAS
            </Text>
            {secretaries.map(renderUserCard)}
          </>
        )}

        {/* Info Box */}
        <View style={[styles.infoBox, { backgroundColor: colors.info + '15', borderColor: colors.info }]}>
          <Ionicons name="information-circle" size={20} color={colors.info} />
          <Text style={[styles.infoText, { color: colors.text }]}>
            Tu perfil determina qué funcionalidades tendrás disponibles en el sistema.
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
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingTop: 0,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 12,
    marginLeft: 4,
  },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 1,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  userRole: {
    fontSize: 14,
  },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    gap: 12,
    marginTop: 20,
  },
  infoText: {
    fontSize: 14,
    flex: 1,
    lineHeight: 20,
  },
  spacer: {
    height: 40,
  },
});
