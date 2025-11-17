import { Colors } from '@/constants/Colors';
import { dummyAppointments, dummyBudgets, dummyPatients, dummyPayments, dummyTreatments } from '@/data/dummy';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

type TabType = 'info' | 'history' | 'appointments' | 'budgets' | 'documents' | 'payments';

export default function PatientDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme];
  
  const [activeTab, setActiveTab] = useState<TabType>('info');

  // Buscar el paciente
  const patient = dummyPatients.find(p => p.id === id);

  // Filtrar datos relacionados
  const patientTreatments = dummyTreatments.filter(t => t.patientId === id);
  const patientAppointments = dummyAppointments.filter(a => a.patientId === id);
  const patientBudgets = dummyBudgets.filter(b => b.patientId === id);
  const patientPayments = dummyPayments.filter(p => p.patientId === id);

  if (!patient) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Text style={[styles.errorText, { color: colors.text }]}>Paciente no encontrado</Text>
      </View>
    );
  }

  const tabs: { key: TabType; label: string }[] = [
    { key: 'info', label: 'Info' },
    { key: 'history', label: 'Historial' },
    { key: 'appointments', label: 'Citas' },
    { key: 'budgets', label: 'Presupuestos' },
    { key: 'documents', label: 'Documentos' },
    { key: 'payments', label: 'Pagos' },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'info':
        return (
          <View>
            <View style={[styles.section, { backgroundColor: colors.card }]}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Información Personal</Text>
              <InfoRow label="Nombre completo" value={`${patient.firstName} ${patient.lastName}`} colors={colors} />
              <InfoRow label="Fecha de nacimiento" value={patient.dateOfBirth} colors={colors} />
              <InfoRow label="Edad" value={`${new Date().getFullYear() - new Date(patient.dateOfBirth).getFullYear()} años`} colors={colors} />
              <InfoRow label="Género" value={patient.gender === 'male' ? 'Masculino' : 'Femenino'} colors={colors} />
            </View>

            <View style={[styles.section, { backgroundColor: colors.card }]}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Contacto</Text>
              <InfoRow label="Teléfono" value={patient.phone} colors={colors} icon="call" />
              <InfoRow label="Email" value={patient.email} colors={colors} icon="mail" />
              <InfoRow label="Dirección" value={patient.address} colors={colors} icon="location" />
            </View>

            <View style={[styles.section, { backgroundColor: colors.card }]}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Información Médica</Text>
              <InfoRow 
                label="Alergias" 
                value={patient.allergies?.length ? patient.allergies.join(', ') : 'Ninguna'} 
                colors={colors}
                alert={patient.allergies?.length ? true : false}
              />
              <InfoRow 
                label="Condiciones médicas" 
                value={patient.medicalConditions?.length ? patient.medicalConditions.join(', ') : 'Ninguna'} 
                colors={colors}
                alert={patient.medicalConditions?.length ? true : false}
              />
            </View>

            <View style={[styles.section, { backgroundColor: colors.card }]}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Historial de Visitas</Text>
              <InfoRow label="Última visita" value={patient.lastVisit || 'Sin visitas'} colors={colors} />
              <InfoRow label="Próxima cita" value={patient.nextAppointment || 'Sin citas programadas'} colors={colors} />
            </View>
          </View>
        );

      case 'history':
        return (
          <View>
            <View style={styles.buttonRow}>
              <Pressable
                style={[styles.addButton, styles.halfButton, { backgroundColor: colors.tint }]}
                onPress={() => router.push(`/patients/${id}/new-treatment`)}
              >
                <Ionicons name="add" size={20} color="#fff" />
                <Text style={styles.addButtonText}>Registrar Tratamiento</Text>
              </Pressable>

              <Pressable
                style={[styles.addButton, styles.halfButton, { backgroundColor: colors.tint }]}
                onPress={() => router.push(`/patients/${id}/odontogram`)}
              >
                <Ionicons name="medkit" size={20} color="#fff" />
                <Text style={styles.addButtonText}>Odontograma</Text>
              </Pressable>
            </View>

            {patientTreatments.length === 0 ? (
              <View style={styles.emptyState}>
                <Ionicons name="medical-outline" size={48} color={colors.textSecondary} />
                <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
                  Sin tratamientos registrados
                </Text>
              </View>
            ) : (
              patientTreatments.map((treatment) => (
                <View key={treatment.id} style={[styles.card, { backgroundColor: colors.card }]}>
                  <View style={styles.cardHeader}>
                    <Text style={[styles.cardTitle, { color: colors.text }]}>{treatment.type}</Text>
                    <Text style={[styles.cardDate, { color: colors.textSecondary }]}>{treatment.date}</Text>
                  </View>
                  {treatment.tooth && (
                    <Text style={[styles.cardDetail, { color: colors.textSecondary }]}>
                      Diente: {treatment.tooth}
                    </Text>
                  )}
                  <Text style={[styles.cardDescription, { color: colors.text }]}>
                    {treatment.description}
                  </Text>
                  {treatment.notes && (
                    <Text style={[styles.cardNotes, { color: colors.textSecondary }]}>
                      Nota: {treatment.notes}
                    </Text>
                  )}
                  <Text style={[styles.cardCost, { color: colors.tint }]}>
                    ${treatment.cost.toLocaleString('es-AR')}
                  </Text>
                </View>
              ))
            )}
          </View>
        );

      case 'appointments':
        return (
          <View>
            <Pressable
              style={[styles.addButton, { backgroundColor: colors.tint }]}
              onPress={() => router.push('/appointments/new')}
            >
              <Ionicons name="add" size={20} color="#fff" />
              <Text style={styles.addButtonText}>Nueva Cita</Text>
            </Pressable>

            {patientAppointments.length === 0 ? (
              <View style={styles.emptyState}>
                <Ionicons name="calendar-outline" size={48} color={colors.textSecondary} />
                <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
                  Sin citas registradas
                </Text>
              </View>
            ) : (
              patientAppointments.map((appointment) => (
                <View key={appointment.id} style={[styles.card, { backgroundColor: colors.card }]}>
                  <View style={styles.cardHeader}>
                    <Text style={[styles.cardTitle, { color: colors.text }]}>{appointment.type}</Text>
                    <View style={[
                      styles.statusBadge,
                      { backgroundColor: getStatusColor(appointment.status, colors) }
                    ]}>
                      <Text style={styles.statusText}>{getStatusLabel(appointment.status)}</Text>
                    </View>
                  </View>
                  <Text style={[styles.cardDate, { color: colors.textSecondary }]}>
                    {appointment.date} a las {appointment.time}
                  </Text>
                  <Text style={[styles.cardDetail, { color: colors.textSecondary }]}>
                    Duración: {appointment.duration} min
                  </Text>
                  {appointment.notes && (
                    <Text style={[styles.cardNotes, { color: colors.textSecondary }]}>
                      Nota: {appointment.notes}
                    </Text>
                  )}
                </View>
              ))
            )}
          </View>
        );

      case 'budgets':
        return (
          <View>
            <Pressable
              style={[styles.addButton, { backgroundColor: colors.tint }]}
              onPress={() => router.push({
                pathname: '/budgets/new',
                params: { patientId: id }
              })}
            >
              <Ionicons name="add" size={20} color="#fff" />
              <Text style={styles.addButtonText}>Nuevo Presupuesto</Text>
            </Pressable>

            {patientBudgets.length === 0 ? (
              <View style={styles.emptyState}>
                <Ionicons name="document-text-outline" size={48} color={colors.textSecondary} />
                <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
                  Sin presupuestos generados
                </Text>
              </View>
            ) : (
              patientBudgets.map((budget) => (
                <Pressable 
                  key={budget.id} 
                  style={[styles.card, { backgroundColor: colors.card }]}
                  onPress={() => router.push(`/budgets/${budget.id}` as any)}
                >
                  <View style={styles.cardHeader}>
                    <Text style={[styles.cardTitle, { color: colors.text }]}>
                      Presupuesto #{budget.id}
                    </Text>
                    <View style={[
                      styles.statusBadge,
                      { backgroundColor: getBudgetStatusColor(budget.status, colors) }
                    ]}>
                      <Text style={styles.statusText}>{getBudgetStatusLabel(budget.status)}</Text>
                    </View>
                  </View>
                  <Text style={[styles.cardDate, { color: colors.textSecondary }]}>
                    Creado: {budget.date}
                  </Text>
                  <Text style={[styles.cardDetail, { color: colors.textSecondary }]}>
                    Válido hasta: {budget.validUntil}
                  </Text>
                  <View style={styles.budgetItems}>
                    {budget.items.map((item) => (
                      <Text key={item.id} style={[styles.budgetItem, { color: colors.text }]}>
                        • {item.name} - ${item.total.toLocaleString('es-AR')}
                      </Text>
                    ))}
                  </View>
                  <Text style={[styles.budgetTotal, { color: colors.tint }]}>
                    Total: ${budget.total.toLocaleString('es-AR')}
                  </Text>
                  {budget.notes && (
                    <Text style={[styles.cardNotes, { color: colors.textSecondary }]}>
                      {budget.notes}
                    </Text>
                  )}
                </Pressable>
              ))
            )}
          </View>
        );

      case 'documents':
        return (
          <View style={styles.emptyState}>
            <Ionicons name="folder-open-outline" size={48} color={colors.textSecondary} />
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
              Sin documentos adjuntos
            </Text>
            <Text style={[styles.emptySubtext, { color: colors.textSecondary }]}>
              Radiografías, consentimientos y fotos aparecerán aquí
            </Text>
          </View>
        );

      case 'payments':
        return (
          <View>
            <Pressable
              style={[styles.addButton, { backgroundColor: colors.tint }]}
              onPress={() => router.push({
                pathname: '/payments/new',
                params: { patientId: id }
              })}
            >
              <Ionicons name="add" size={20} color="#fff" />
              <Text style={styles.addButtonText}>Registrar Pago</Text>
            </Pressable>

            {patientPayments.length === 0 ? (
              <View style={styles.emptyState}>
                <Ionicons name="card-outline" size={48} color={colors.textSecondary} />
                <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
                  Sin pagos registrados
                </Text>
              </View>
            ) : (
              <>
                <View style={[styles.section, { backgroundColor: colors.card, marginBottom: 16 }]}>
                  <View style={styles.paymentSummary}>
                    <View>
                      <Text style={[styles.paymentSummaryLabel, { color: colors.textSecondary }]}>
                        Total pagado
                      </Text>
                      <Text style={[styles.paymentSummaryValue, { color: colors.success }]}>
                        ${patientPayments.reduce((sum, p) => sum + p.amount, 0).toLocaleString('es-AR')}
                      </Text>
                    </View>
                  </View>
                </View>

                {patientPayments.map((payment) => (
                  <View key={payment.id} style={[styles.card, { backgroundColor: colors.card }]}>
                    <View style={styles.cardHeader}>
                      <Text style={[styles.cardTitle, { color: colors.text }]}>${payment.amount.toLocaleString('es-AR')}</Text>
                      <Text style={[styles.cardDate, { color: colors.textSecondary }]}>{payment.date}</Text>
                    </View>
                    <Text style={[styles.cardDetail, { color: colors.textSecondary }]}>
                      Método: {getPaymentMethodLabel(payment.method)}
                    </Text>
                    <Text style={[styles.cardDescription, { color: colors.text }]}>
                      {payment.concept}
                    </Text>
                  </View>
                ))}
              </>
            )}
          </View>
        );

      default:
        return null;
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.card }]}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </Pressable>

        <View style={styles.headerContent}>
          <View style={[styles.largeAvatar, { backgroundColor: colors.tint }]}>
            <Text style={styles.largeAvatarText}>
              {patient.firstName[0]}{patient.lastName[0]}
            </Text>
          </View>
          <Text style={[styles.patientName, { color: colors.text }]}>
            {patient.firstName} {patient.lastName}
          </Text>
          <Text style={[styles.patientSubtitle, { color: colors.textSecondary }]}>
            {patient.email}
          </Text>

          {/* Quick Actions */}
          <View style={styles.quickActions}>
            <Pressable style={[styles.actionButton, { backgroundColor: colors.tint }]}>
              <Ionicons name="call" size={20} color="#FFF" />
            </Pressable>
            <Pressable style={[styles.actionButton, { backgroundColor: colors.tint }]}>
              <Ionicons name="chatbubble" size={20} color="#FFF" />
            </Pressable>
            <Pressable style={[styles.actionButton, { backgroundColor: colors.tint }]}>
              <Ionicons name="calendar" size={20} color="#FFF" />
            </Pressable>
          </View>
        </View>
      </View>

      {/* Tabs */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={[styles.tabBar, { backgroundColor: colors.card }]}>
        {tabs.map((tab) => (
          <Pressable
            key={tab.key}
            onPress={() => setActiveTab(tab.key)}
            style={[
              styles.tab,
              activeTab === tab.key && { borderBottomColor: colors.tint, borderBottomWidth: 2 }
            ]}
          >
            <Text style={[
              styles.tabLabel,
              { color: activeTab === tab.key ? colors.tint : colors.textSecondary }
            ]}>
              {tab.label}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* Content */}
      <ScrollView style={styles.content}>
        {renderTabContent()}
      </ScrollView>
    </View>
  );
}

// Helper Components
function InfoRow({ 
  label, 
  value, 
  colors, 
  icon, 
  alert 
}: { 
  label: string; 
  value: string; 
  colors: any; 
  icon?: any; 
  alert?: boolean;
}) {
  return (
    <View style={styles.infoRow}>
      <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>{label}</Text>
      <View style={styles.infoValueContainer}>
        {icon && <Ionicons name={icon} size={16} color={colors.tint} style={styles.infoIcon} />}
        <Text style={[
          styles.infoValue, 
          { color: alert ? colors.error : colors.text }
        ]}>
          {value}
        </Text>
      </View>
    </View>
  );
}

// Helper Functions
function getStatusColor(status: string, colors: any) {
  switch (status) {
    case 'confirmed': return colors.success;
    case 'pending': return colors.warning;
    case 'completed': return colors.info;
    case 'cancelled': return colors.error;
    default: return colors.textSecondary;
  }
}

function getStatusLabel(status: string) {
  switch (status) {
    case 'confirmed': return 'Confirmada';
    case 'pending': return 'Pendiente';
    case 'completed': return 'Completada';
    case 'cancelled': return 'Cancelada';
    default: return status;
  }
}

function getBudgetStatusColor(status: string, colors: any) {
  switch (status) {
    case 'accepted': return colors.success;
    case 'sent': return colors.info;
    case 'draft': return colors.textSecondary;
    case 'rejected': return colors.error;
    default: return colors.textSecondary;
  }
}

function getBudgetStatusLabel(status: string) {
  switch (status) {
    case 'accepted': return 'Aceptado';
    case 'sent': return 'Enviado';
    case 'draft': return 'Borrador';
    case 'rejected': return 'Rechazado';
    default: return status;
  }
}

function getPaymentMethodLabel(method: string) {
  switch (method) {
    case 'cash': return 'Efectivo';
    case 'card': return 'Tarjeta';
    case 'transfer': return 'Transferencia';
    default: return method;
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 60,
    paddingBottom: 20,
    alignItems: 'center',
  },
  backButton: {
    position: 'absolute',
    top: 60,
    left: 16,
    zIndex: 10,
  },
  headerContent: {
    alignItems: 'center',
  },
  largeAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  largeAvatarText: {
    color: '#FFF',
    fontSize: 32,
    fontWeight: '600',
  },
  patientName: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 4,
  },
  patientSubtitle: {
    fontSize: 14,
    marginBottom: 16,
  },
  quickActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabBar: {
    flexGrow: 0,
  },
  tab: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  tabLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  section: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  infoLabel: {
    fontSize: 14,
    flex: 1,
  },
  infoValueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    justifyContent: 'flex-end',
  },
  infoIcon: {
    marginRight: 6,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'right',
  },
  card: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
  },
  cardDate: {
    fontSize: 14,
  },
  cardDetail: {
    fontSize: 14,
    marginBottom: 4,
  },
  cardDescription: {
    fontSize: 14,
    marginVertical: 8,
  },
  cardNotes: {
    fontSize: 13,
    fontStyle: 'italic',
    marginTop: 8,
  },
  cardCost: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 8,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600',
  },
  budgetItems: {
    marginVertical: 8,
  },
  budgetItem: {
    fontSize: 14,
    marginBottom: 4,
  },
  budgetTotal: {
    fontSize: 20,
    fontWeight: '700',
    marginTop: 8,
  },
  paymentSummary: {
    alignItems: 'center',
  },
  paymentSummaryLabel: {
    fontSize: 14,
    marginBottom: 4,
  },
  paymentSummaryValue: {
    fontSize: 28,
    fontWeight: '700',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 16,
    marginTop: 16,
    fontWeight: '500',
  },
  emptySubtext: {
    fontSize: 14,
    marginTop: 8,
    textAlign: 'center',
  },
  errorText: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 20,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginBottom: 16,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  halfButton: {
    flex: 1,
  },
  addButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});
