import { Colors } from '@/constants/Colors';
import { dummyAppointments, dummyPatients } from '@/data/dummy';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function AppointmentDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme];

  // Buscar la cita
  const appointment = dummyAppointments.find(a => a.id === id);
  const patient = appointment ? dummyPatients.find(p => p.id === appointment.patientId) : null;

  if (!appointment) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Text style={[styles.errorText, { color: colors.text }]}>Cita no encontrada</Text>
      </View>
    );
  }

  const getStatusColor = () => {
    switch (appointment.status) {
      case 'confirmed': return colors.success;
      case 'pending': return colors.warning;
      case 'completed': return colors.info;
      case 'cancelled': return colors.error;
      default: return colors.textSecondary;
    }
  };

  const getStatusLabel = () => {
    switch (appointment.status) {
      case 'confirmed': return 'Confirmada';
      case 'pending': return 'Pendiente';
      case 'completed': return 'Completada';
      case 'cancelled': return 'Cancelada';
      default: return appointment.status;
    }
  };

  const handleEdit = () => {
    Alert.alert('Editar cita', 'Función de edición en desarrollo');
  };

  const handleCancel = () => {
    Alert.alert(
      'Cancelar cita',
      '¿Está seguro que desea cancelar esta cita?',
      [
        { text: 'No', style: 'cancel' },
        { 
          text: 'Sí, cancelar', 
          style: 'destructive',
          onPress: () => {
            Alert.alert('Cita cancelada', 'La cita ha sido cancelada exitosamente');
            router.back();
          }
        },
      ]
    );
  };

  const handleConfirm = () => {
    Alert.alert('Cita confirmada', 'La cita ha sido confirmada exitosamente');
  };

  const handleComplete = () => {
    Alert.alert('Cita completada', 'La cita ha sido marcada como completada');
  };

  const handleSendReminder = () => {
    Alert.alert('Recordatorio enviado', `Se ha enviado un recordatorio a ${appointment.patientName}`);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.card }]}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Detalle de Cita</Text>
        <Pressable onPress={handleEdit} style={styles.editButton}>
          <Ionicons name="create-outline" size={24} color={colors.tint} />
        </Pressable>
      </View>

      <ScrollView style={styles.content}>
        {/* Estado */}
        <View style={[styles.statusBanner, { backgroundColor: getStatusColor() + '20', borderColor: getStatusColor() }]}>
          <View style={[styles.statusDot, { backgroundColor: getStatusColor() }]} />
          <Text style={[styles.statusText, { color: getStatusColor() }]}>{getStatusLabel()}</Text>
        </View>

        {/* Información Principal */}
        <View style={[styles.card, { backgroundColor: colors.card }]}>
          <View style={styles.infoRow}>
            <Ionicons name="calendar" size={24} color={colors.tint} />
            <View style={styles.infoContent}>
              <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Fecha</Text>
              <Text style={[styles.infoValue, { color: colors.text }]}>
                {new Date(appointment.date).toLocaleDateString('es-AR', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <Ionicons name="time" size={24} color={colors.tint} />
            <View style={styles.infoContent}>
              <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Hora</Text>
              <Text style={[styles.infoValue, { color: colors.text }]}>{appointment.time}</Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <Ionicons name="hourglass" size={24} color={colors.tint} />
            <View style={styles.infoContent}>
              <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Duración</Text>
              <Text style={[styles.infoValue, { color: colors.text }]}>{appointment.duration} minutos</Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <Ionicons name="medical" size={24} color={colors.tint} />
            <View style={styles.infoContent}>
              <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Tipo de tratamiento</Text>
              <Text style={[styles.infoValue, { color: colors.text }]}>{appointment.type}</Text>
            </View>
          </View>
        </View>

        {/* Paciente */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Paciente</Text>
        <Pressable 
          style={[styles.card, { backgroundColor: colors.card }]}
          onPress={() => patient && router.push(`/patients/${patient.id}`)}
        >
          <View style={styles.patientCard}>
            <View style={[styles.avatar, { backgroundColor: colors.tint }]}>
              <Text style={styles.avatarText}>
                {patient ? patient.firstName[0] + patient.lastName[0] : '?'}
              </Text>
            </View>
            <View style={styles.patientInfo}>
              <Text style={[styles.patientName, { color: colors.text }]}>
                {appointment.patientName}
              </Text>
              {patient && (
                <>
                  <Text style={[styles.patientDetail, { color: colors.textSecondary }]}>
                    {patient.phone}
                  </Text>
                  <Text style={[styles.patientDetail, { color: colors.textSecondary }]}>
                    {patient.email}
                  </Text>
                </>
              )}
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
          </View>
        </Pressable>

        {/* Notas */}
        {appointment.notes && (
          <>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Notas</Text>
            <View style={[styles.card, { backgroundColor: colors.card }]}>
              <Text style={[styles.notesText, { color: colors.text }]}>{appointment.notes}</Text>
            </View>
          </>
        )}

        {/* Tratamientos realizados (solo si está completada) */}
        {appointment.status === 'completed' && (
          <>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Tratamientos Realizados</Text>
            <View style={[styles.card, { backgroundColor: colors.card }]}>
              <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
                No hay tratamientos registrados para esta cita
              </Text>
            </View>
          </>
        )}

        {/* Botones de Acción */}
        <View style={styles.actionsContainer}>
          {appointment.status === 'pending' && (
            <Pressable 
              style={[styles.actionButton, { backgroundColor: colors.success }]}
              onPress={handleConfirm}
            >
              <Ionicons name="checkmark-circle" size={20} color="#FFF" />
              <Text style={styles.actionButtonText}>Confirmar cita</Text>
            </Pressable>
          )}

          {(appointment.status === 'confirmed' || appointment.status === 'pending') && (
            <Pressable 
              style={[styles.actionButton, { backgroundColor: colors.info }]}
              onPress={handleComplete}
            >
              <Ionicons name="checkmark-done" size={20} color="#FFF" />
              <Text style={styles.actionButtonText}>Marcar como completada</Text>
            </Pressable>
          )}

          {(appointment.status !== 'cancelled' && appointment.status !== 'completed') && (
            <Pressable 
              style={[styles.actionButton, { backgroundColor: colors.tint }]}
              onPress={handleSendReminder}
            >
              <Ionicons name="notifications" size={20} color="#FFF" />
              <Text style={styles.actionButtonText}>Enviar recordatorio</Text>
            </Pressable>
          )}

          {(appointment.status !== 'cancelled' && appointment.status !== 'completed') && (
            <Pressable 
              style={[styles.actionButtonOutline, { borderColor: colors.error }]}
              onPress={handleCancel}
            >
              <Ionicons name="close-circle" size={20} color={colors.error} />
              <Text style={[styles.actionButtonOutlineText, { color: colors.error }]}>Cancelar cita</Text>
            </Pressable>
          )}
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 60,
    paddingBottom: 16,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    flex: 1,
    textAlign: 'center',
  },
  editButton: {
    padding: 4,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  statusBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    marginBottom: 20,
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  statusText: {
    fontSize: 16,
    fontWeight: '700',
  },
  card: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  infoContent: {
    marginLeft: 16,
    flex: 1,
  },
  infoLabel: {
    fontSize: 13,
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 8,
    marginBottom: 12,
  },
  patientCard: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '600',
  },
  patientInfo: {
    flex: 1,
  },
  patientName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  patientDetail: {
    fontSize: 13,
    marginBottom: 2,
  },
  notesText: {
    fontSize: 15,
    lineHeight: 22,
  },
  emptyText: {
    fontSize: 14,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  actionsContainer: {
    marginTop: 8,
    gap: 12,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    gap: 8,
  },
  actionButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
  actionButtonOutline: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    gap: 8,
  },
  actionButtonOutlineText: {
    fontSize: 16,
    fontWeight: '600',
  },
  spacer: {
    height: 40,
  },
  errorText: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 40,
  },
});
