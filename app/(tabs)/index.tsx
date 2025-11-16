import { Colors } from '@/constants/Colors';
import { dummyAppointments, dummyDentist } from '@/data/dummy';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme];

  const todayAppointments = dummyAppointments.filter(
    apt => apt.date === '2025-11-16'
  );

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <View style={styles.header}>
        <Text style={[styles.greeting, { color: colors.text }]}>
          Hola, Dr. {dummyDentist.lastName} 👋
        </Text>
        <Text style={[styles.date, { color: colors.textSecondary }]}>
          16 de Noviembre, 2025
        </Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={[styles.statCard, { backgroundColor: colors.card }]}>
          <Ionicons name="calendar" size={24} color={colors.info} />
          <Text style={[styles.statNumber, { color: colors.text }]}>
            {todayAppointments.length}
          </Text>
          <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
            Citas hoy
          </Text>
        </View>

        <View style={[styles.statCard, { backgroundColor: colors.card }]}>
          <Ionicons name="people" size={24} color={colors.success} />
          <Text style={[styles.statNumber, { color: colors.text }]}>24</Text>
          <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
            Pacientes
          </Text>
        </View>

        <View style={[styles.statCard, { backgroundColor: colors.card }]}>
          <Ionicons name="checkmark-circle" size={24} color={colors.warning} />
          <Text style={[styles.statNumber, { color: colors.text }]}>5</Text>
          <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
            Esta semana
          </Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Accesos Rápidos
        </Text>
        <View style={styles.quickActions}>
          <Pressable 
            style={[styles.actionButton, { backgroundColor: colors.tint }]}
            onPress={() => router.push('/appointments/new')}
          >
            <Ionicons name="add-circle" size={24} color="#FFF" />
            <Text style={styles.actionText}>Nueva Cita</Text>
          </Pressable>
          <Pressable 
            style={[styles.actionButton, { backgroundColor: colors.success }]}
            onPress={() => router.push('/patients/new')}
          >
            <Ionicons name="person-add" size={24} color="#FFF" />
            <Text style={styles.actionText}>Nuevo Paciente</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Citas de Hoy
        </Text>
        {todayAppointments.map((apt) => (
          <Pressable
            key={apt.id}
            style={[styles.appointmentCard, { backgroundColor: colors.card }]}
            onPress={() => router.push(`/appointments/${apt.id}`)}
          >
            <View style={styles.appointmentTime}>
              <Text style={[styles.time, { color: colors.tint }]}>
                {apt.time}
              </Text>
            </View>
            <View style={styles.appointmentInfo}>
              <Text style={[styles.patientName, { color: colors.text }]}>
                {apt.patientName}
              </Text>
              <Text style={[styles.appointmentType, { color: colors.textSecondary }]}>
                {apt.type}
              </Text>
            </View>
            <View style={[
              styles.statusBadge,
              { backgroundColor: apt.status === 'completed' ? colors.success : colors.warning }
            ]}>
              <Text style={styles.statusText}>
                {apt.status === 'completed' ? '✓' : '⏱'}
              </Text>
            </View>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingTop: 10,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  date: {
    fontSize: 14,
    marginTop: 4,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
  },
  statCard: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    gap: 8,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  statLabel: {
    fontSize: 12,
    textAlign: 'center',
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  quickActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  actionText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600',
  },
  appointmentCard: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: 'center',
  },
  appointmentTime: {
    marginRight: 16,
  },
  time: {
    fontSize: 16,
    fontWeight: '600',
  },
  appointmentInfo: {
    flex: 1,
  },
  patientName: {
    fontSize: 16,
    fontWeight: '500',
  },
  appointmentType: {
    fontSize: 14,
    marginTop: 2,
  },
  statusBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusText: {
    color: '#FFF',
    fontSize: 16,
  },
});
