import { Colors } from '@/constants/Colors';
import { TreatmentTemplate, treatmentTemplates } from '@/data/clinicConfig';
import { dummyBudgets, dummyPatients } from '@/data/dummy';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

type BudgetItem = {
  id: string;
  treatmentId: string;
  name: string;
  quantity: number;
  unitPrice: number;
  total: number;
  duration: number;
};

type BudgetStatus = 'draft' | 'sent' | 'accepted' | 'rejected' | 'pending' | 'approved';

export default function BudgetDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme];

  const budget = dummyBudgets.find(b => b.id === id);
  const patient = budget ? dummyPatients.find(p => p.id === budget.patientId) : null;

  const [isEditing, setIsEditing] = useState(false);
  const [items, setItems] = useState<BudgetItem[]>(
    budget?.items.map(item => ({
      id: item.id,
      treatmentId: item.id,
      name: item.name,
      quantity: 1,
      unitPrice: item.total,
      total: item.total,
      duration: 60, // duracion por defecto
    })) || []
  );
  const [status, setStatus] = useState<BudgetStatus>(budget?.status || 'pending');
  const [notes, setNotes] = useState(budget?.notes || '');
  const [discount, setDiscount] = useState('0');
  const [searchQuery, setSearchQuery] = useState('');

  if (!budget || !patient) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Text style={[styles.errorText, { color: colors.text }]}>Presupuesto no encontrado</Text>
      </View>
    );
  }

  const filteredTreatments = treatmentTemplates.filter(treatment => 
    treatment.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const groupedTreatments = filteredTreatments.reduce((groups, treatment) => {
    const category = treatment.category;
    if (!groups[category]) {
      groups[category] = [];
    }
    groups[category].push(treatment);
    return groups;
  }, {} as Record<string, TreatmentTemplate[]>);

  const categoryLabels: Record<string, string> = {
    preventive: '🛡️ Preventivos',
    restorative: '🔧 Restauradores',
    cosmetic: '✨ Estéticos',
    surgery: '⚕️ Cirugía',
    orthodontics: '📐 Ortodoncia',
    endodontics: '🦷 Endodoncia',
    other: '📋 Otros',
  };

  const addItem = (treatmentId: string) => {
    const treatment = treatmentTemplates.find((t: TreatmentTemplate) => t.id === treatmentId);
    if (!treatment) return;

    const newItem: BudgetItem = {
      id: Date.now().toString(),
      treatmentId: treatment.id,
      name: treatment.name,
      quantity: 1,
      unitPrice: treatment.defaultPrice,
      total: treatment.defaultPrice,
      duration: treatment.estimatedDuration,
    };

    setItems([...items, newItem]);
    setSearchQuery('');
  };

  const removeItem = (itemId: string) => {
    setItems(items.filter(item => item.id !== itemId));
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity < 1) return;
    setItems(items.map(item => 
      item.id === itemId 
        ? { ...item, quantity, total: item.unitPrice * quantity }
        : item
    ));
  };

  const subtotal = items.reduce((sum, item) => sum + item.total, 0);
  const discountAmount = (subtotal * parseFloat(discount || '0')) / 100;
  const total = subtotal - discountAmount;

  const handleSave = () => {
    Alert.alert(
      'Presupuesto actualizado',
      'Los cambios se guardaron correctamente',
      [{ text: 'OK', onPress: () => router.back() }]
    );
  };

  const handleChangeStatus = (newStatus: BudgetStatus) => {
    const statusLabels: Record<BudgetStatus, string> = {
      draft: 'Borrador',
      pending: 'Pendiente',
      sent: 'Enviado',
      approved: 'Aprobado',
      accepted: 'Aceptado',
      rejected: 'Rechazado',
    };

    Alert.alert(
      'Cambiar estado',
      `¿Marcar presupuesto como "${statusLabels[newStatus]}"?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Confirmar', 
          onPress: () => {
            setStatus(newStatus);
            Alert.alert('Estado actualizado', `Presupuesto marcado como ${statusLabels[newStatus]}`);
          }
        },
      ]
    );
  };

  const handleDelete = () => {
    Alert.alert(
      'Eliminar presupuesto',
      '¿Estás seguro? Esta acción no se puede deshacer.',
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Eliminar', 
          style: 'destructive',
          onPress: () => router.back()
        },
      ]
    );
  };

  const handleDuplicate = () => {
    Alert.alert(
      'Duplicar presupuesto',
      'Se creará una copia de este presupuesto',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Duplicar', onPress: () => Alert.alert('Presupuesto duplicado') },
      ]
    );
  };

  const getStatusColor = (status: BudgetStatus) => {
    switch (status) {
      case 'approved':
      case 'accepted': 
        return '#10B981';
      case 'rejected': 
        return '#EF4444';
      case 'sent': 
        return '#3B82F6';
      case 'draft': 
        return '#6B7280';
      default: 
        return '#F59E0B';
    }
  };

  const getStatusLabel = (status: BudgetStatus) => {
    switch (status) {
      case 'approved': return 'Aprobado';
      case 'accepted': return 'Aceptado';
      case 'rejected': return 'Rechazado';
      case 'sent': return 'Enviado';
      case 'draft': return 'Borrador';
      default: return 'Pendiente';
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </Pressable>
        <View style={styles.headerContent}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>
            Presupuesto #{budget.id}
          </Text>
          <Text style={[styles.headerSubtitle, { color: colors.textSecondary }]}>
            {patient.firstName} {patient.lastName}
          </Text>
        </View>
        <Pressable onPress={() => setIsEditing(!isEditing)} style={styles.editButton}>
          <Ionicons 
            name={isEditing ? "close" : "create-outline"} 
            size={24} 
            color={colors.tint} 
          />
        </Pressable>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Estado y fechas */}
        <View style={[styles.section, { backgroundColor: colors.card }]}>
          <View style={styles.statusContainer}>
            <View style={styles.statusInfo}>
              <Text style={[styles.label, { color: colors.textSecondary }]}>Estado</Text>
              <View style={[styles.statusBadge, { backgroundColor: getStatusColor(status) }]}>
                <Text style={styles.statusText}>{getStatusLabel(status)}</Text>
              </View>
            </View>
            
            {isEditing && status === 'pending' && (
              <View style={styles.statusActions}>
                <Pressable 
                  style={[styles.statusButton, { backgroundColor: '#10B981' }]}
                  onPress={() => handleChangeStatus('approved')}
                >
                  <Ionicons name="checkmark-circle" size={20} color="#fff" />
                  <Text style={styles.statusButtonText}>Aprobar</Text>
                </Pressable>
                <Pressable 
                  style={[styles.statusButton, { backgroundColor: '#EF4444' }]}
                  onPress={() => handleChangeStatus('rejected')}
                >
                  <Ionicons name="close-circle" size={20} color="#fff" />
                  <Text style={styles.statusButtonText}>Rechazar</Text>
                </Pressable>
              </View>
            )}
          </View>

          <View style={styles.datesRow}>
            <View style={styles.dateItem}>
              <Text style={[styles.dateLabel, { color: colors.textSecondary }]}>Creado</Text>
              <Text style={[styles.dateValue, { color: colors.text }]}>{budget.date}</Text>
            </View>
            <View style={styles.dateItem}>
              <Text style={[styles.dateLabel, { color: colors.textSecondary }]}>Válido hasta</Text>
              <Text style={[styles.dateValue, { color: colors.text }]}>{budget.validUntil}</Text>
            </View>
          </View>
        </View>

        {/* Agregar tratamientos (solo en modo edición) */}
        {isEditing && (
          <View style={[styles.section, { backgroundColor: colors.card }]}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Agregar Tratamientos</Text>
            
            <View style={styles.searchContainer}>
              <Ionicons name="search" size={20} color={colors.textSecondary} style={styles.searchIcon} />
              <TextInput
                style={[styles.searchInput, { 
                  backgroundColor: colors.backgroundSecondary,
                  color: colors.text,
                  borderColor: colors.border,
                }]}
                placeholder="Buscar tratamiento..."
                placeholderTextColor={colors.textSecondary}
                value={searchQuery}
                onChangeText={setSearchQuery}
                autoCapitalize="none"
              />
              {searchQuery.length > 0 && (
                <Pressable onPress={() => setSearchQuery('')} style={styles.clearButton}>
                  <Ionicons name="close-circle" size={20} color={colors.textSecondary} />
                </Pressable>
              )}
            </View>

            {searchQuery.length > 0 && (
              <ScrollView style={styles.treatmentsList} nestedScrollEnabled>
                {Object.entries(groupedTreatments).map(([category, treatments]) => (
                  <View key={category} style={styles.categoryGroup}>
                    <Text style={[styles.categoryLabel, { color: colors.textSecondary }]}>
                      {categoryLabels[category] || category}
                    </Text>
                    {treatments.map((treatment: TreatmentTemplate) => (
                      <Pressable
                        key={treatment.id}
                        style={[styles.treatmentItem, { 
                          backgroundColor: colors.backgroundSecondary,
                          borderColor: colors.border,
                        }]}
                        onPress={() => addItem(treatment.id)}
                      >
                        <View style={styles.treatmentInfo}>
                          <Text style={[styles.treatmentNameList, { color: colors.text }]}>
                            {treatment.name}
                          </Text>
                          <Text style={[styles.treatmentPriceList, { color: colors.tint }]}>
                            ${treatment.defaultPrice.toLocaleString('es-AR')}
                          </Text>
                        </View>
                        <Ionicons name="add-circle" size={28} color={colors.tint} />
                      </Pressable>
                    ))}
                  </View>
                ))}
              </ScrollView>
            )}
          </View>
        )}

        {/* Items del Presupuesto */}
        <View style={[styles.section, { backgroundColor: colors.card }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Tratamientos Incluidos</Text>
          
          {items.map((item) => (
            <View key={item.id} style={[styles.itemCard, { 
              backgroundColor: colors.backgroundSecondary,
              borderColor: colors.border,
            }]}>
              <View style={styles.itemHeader}>
                <Text style={[styles.itemName, { color: colors.text }]}>{item.name}</Text>
                {isEditing && (
                  <Pressable onPress={() => removeItem(item.id)}>
                    <Ionicons name="close-circle" size={24} color={colors.error} />
                  </Pressable>
                )}
              </View>

              <View style={styles.itemDetails}>
                <View style={styles.itemDetailRow}>
                  <Text style={[styles.itemLabel, { color: colors.textSecondary }]}>
                    Precio unitario:
                  </Text>
                  <Text style={[styles.itemValue, { color: colors.text }]}>
                    ${item.unitPrice.toLocaleString('es-AR')}
                  </Text>
                </View>

                <View style={styles.itemDetailRow}>
                  <Text style={[styles.itemLabel, { color: colors.textSecondary }]}>
                    Cantidad:
                  </Text>
                  {isEditing ? (
                    <View style={styles.quantityControl}>
                      <Pressable
                        style={[styles.quantityButton, { backgroundColor: colors.tint }]}
                        onPress={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        <Ionicons name="remove" size={16} color="#fff" />
                      </Pressable>
                      <Text style={[styles.quantityText, { color: colors.text }]}>
                        {item.quantity}
                      </Text>
                      <Pressable
                        style={[styles.quantityButton, { backgroundColor: colors.tint }]}
                        onPress={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        <Ionicons name="add" size={16} color="#fff" />
                      </Pressable>
                    </View>
                  ) : (
                    <Text style={[styles.itemValue, { color: colors.text }]}>
                      {item.quantity}
                    </Text>
                  )}
                </View>

                <View style={[styles.itemTotalRow, { borderTopColor: colors.border }]}>
                  <Text style={[styles.itemTotalLabel, { color: colors.text }]}>
                    Subtotal:
                  </Text>
                  <Text style={[styles.itemTotalValue, { color: colors.tint }]}>
                    ${item.total.toLocaleString('es-AR')}
                  </Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Descuento (solo editable en modo edición) */}
        {isEditing && (
          <View style={[styles.section, { backgroundColor: colors.card }]}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Descuento</Text>
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: colors.text }]}>
                Descuento (%)
              </Text>
              <TextInput
                style={[styles.input, { 
                  backgroundColor: colors.backgroundSecondary,
                  color: colors.text,
                  borderColor: colors.border,
                }]}
                value={discount}
                onChangeText={setDiscount}
                keyboardType="numeric"
                placeholder="0"
                placeholderTextColor={colors.textSecondary}
              />
            </View>
          </View>
        )}

        {/* Notas */}
        <View style={[styles.section, { backgroundColor: colors.card }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Notas</Text>
          {isEditing ? (
            <TextInput
              style={[styles.textarea, { 
                backgroundColor: colors.backgroundSecondary,
                color: colors.text,
                borderColor: colors.border,
              }]}
              value={notes}
              onChangeText={setNotes}
              placeholder="Observaciones o condiciones especiales..."
              placeholderTextColor={colors.textSecondary}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
          ) : (
            <Text style={[styles.notesText, { color: colors.text }]}>
              {notes || 'Sin notas adicionales'}
            </Text>
          )}
        </View>

        {/* Resumen Total */}
        <View style={[styles.summarySection, { backgroundColor: colors.card }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Resumen</Text>
          
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>
              Subtotal:
            </Text>
            <Text style={[styles.summaryValue, { color: colors.text }]}>
              ${subtotal.toLocaleString('es-AR')}
            </Text>
          </View>

          {parseFloat(discount) > 0 && (
            <View style={styles.summaryRow}>
              <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>
                Descuento ({discount}%):
              </Text>
              <Text style={[styles.summaryValue, { color: colors.error }]}>
                -${discountAmount.toLocaleString('es-AR')}
              </Text>
            </View>
          )}

          <View style={[styles.totalRow, { borderTopColor: colors.border }]}>
            <Text style={[styles.totalLabel, { color: colors.text }]}>
              Total:
            </Text>
            <Text style={[styles.totalValue, { color: colors.tint }]}>
              ${total.toLocaleString('es-AR')}
            </Text>
          </View>
        </View>

        {/* Acciones adicionales */}
        {isEditing && (
          <View style={[styles.section, { backgroundColor: colors.card }]}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Acciones</Text>
            
            <Pressable
              style={[styles.actionButton, { 
                backgroundColor: colors.backgroundSecondary,
                borderColor: colors.border,
              }]}
              onPress={handleDuplicate}
            >
              <Ionicons name="copy-outline" size={20} color={colors.text} />
              <Text style={[styles.actionButtonText, { color: colors.text }]}>
                Duplicar Presupuesto
              </Text>
            </Pressable>

            <Pressable
              style={[styles.actionButton, { 
                backgroundColor: colors.backgroundSecondary,
                borderColor: colors.border,
              }]}
              onPress={handleDelete}
            >
              <Ionicons name="trash-outline" size={20} color={colors.error} />
              <Text style={[styles.actionButtonText, { color: colors.error }]}>
                Eliminar Presupuesto
              </Text>
            </Pressable>
          </View>
        )}

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Botones de acción flotantes */}
      {isEditing ? (
        <View style={[styles.footer, { 
          backgroundColor: colors.card,
          borderTopColor: colors.border,
        }]}>
          <Pressable
            style={[styles.saveButton, { backgroundColor: colors.tint }]}
            onPress={handleSave}
          >
            <Ionicons name="checkmark-circle" size={24} color="#fff" />
            <Text style={styles.saveButtonText}>Guardar Cambios</Text>
          </Pressable>
        </View>
      ) : (
        <View style={[styles.footer, { 
          backgroundColor: colors.card,
          borderTopColor: colors.border,
        }]}>
          <Pressable
            style={[styles.actionButtonFooter, { 
              backgroundColor: colors.backgroundSecondary,
              borderColor: colors.border,
            }]}
            onPress={() => Alert.alert('Enviar presupuesto', 'Funcionalidad próximamente')}
          >
            <Ionicons name="send-outline" size={20} color={colors.tint} />
            <Text style={[styles.actionButtonFooterText, { color: colors.tint }]}>
              Enviar
            </Text>
          </Pressable>
          <Pressable
            style={[styles.actionButtonFooter, { 
              backgroundColor: colors.tint,
            }]}
            onPress={() => Alert.alert('Imprimir', 'Funcionalidad próximamente')}
          >
            <Ionicons name="print-outline" size={20} color="#fff" />
            <Text style={[styles.actionButtonFooterText, { color: '#fff' }]}>
              Imprimir
            </Text>
          </Pressable>
        </View>
      )}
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
    padding: 16,
    paddingTop: 60,
    borderBottomWidth: 1,
    gap: 12,
  },
  backButton: {
    padding: 4,
  },
  editButton: {
    padding: 4,
  },
  headerContent: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    fontSize: 14,
    marginTop: 2,
  },
  content: {
    flex: 1,
  },
  section: {
    margin: 16,
    marginBottom: 0,
    padding: 16,
    borderRadius: 12,
    gap: 12,
  },
  summarySection: {
    margin: 16,
    marginBottom: 0,
    padding: 16,
    borderRadius: 12,
    gap: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  statusContainer: {
    gap: 12,
  },
  statusInfo: {
    gap: 8,
  },
  label: {
    fontSize: 13,
    fontWeight: '500',
  },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
  statusActions: {
    flexDirection: 'row',
    gap: 8,
  },
  statusButton: {
    flex: 1,
    flexDirection: 'row',
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  statusButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  datesRow: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 8,
  },
  dateItem: {
    flex: 1,
    gap: 4,
  },
  dateLabel: {
    fontSize: 12,
  },
  dateValue: {
    fontSize: 14,
    fontWeight: '500',
  },
  searchContainer: {
    position: 'relative',
    marginTop: 8,
  },
  searchIcon: {
    position: 'absolute',
    left: 12,
    top: 14,
    zIndex: 1,
  },
  searchInput: {
    paddingVertical: 12,
    paddingLeft: 40,
    paddingRight: 40,
    borderRadius: 12,
    fontSize: 15,
    borderWidth: 1,
  },
  clearButton: {
    position: 'absolute',
    right: 12,
    top: 14,
  },
  treatmentsList: {
    maxHeight: 300,
    marginTop: 12,
  },
  categoryGroup: {
    marginBottom: 16,
  },
  categoryLabel: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  treatmentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 8,
    gap: 12,
  },
  treatmentInfo: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  treatmentNameList: {
    fontSize: 15,
    fontWeight: '600',
  },
  treatmentPriceList: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  itemCard: {
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  itemName: {
    fontSize: 15,
    fontWeight: '600',
    flex: 1,
  },
  itemDetails: {
    gap: 8,
  },
  itemDetailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemLabel: {
    fontSize: 13,
  },
  itemValue: {
    fontSize: 13,
    fontWeight: '500',
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  quantityButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityText: {
    fontSize: 15,
    fontWeight: '600',
    minWidth: 24,
    textAlign: 'center',
  },
  itemTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
    paddingTop: 12,
    borderTopWidth: 1,
  },
  itemTotalLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
  itemTotalValue: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  inputGroup: {
    gap: 8,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '500',
  },
  input: {
    padding: 12,
    borderRadius: 12,
    fontSize: 15,
    borderWidth: 1,
  },
  textarea: {
    padding: 12,
    borderRadius: 12,
    fontSize: 15,
    borderWidth: 1,
    minHeight: 100,
  },
  notesText: {
    fontSize: 14,
    lineHeight: 20,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryLabel: {
    fontSize: 14,
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '500',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    marginTop: 8,
    borderTopWidth: 1,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  totalValue: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  actionButton: {
    flexDirection: 'row',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    marginBottom: 8,
  },
  actionButtonText: {
    fontSize: 15,
    fontWeight: '500',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    borderTopWidth: 1,
    flexDirection: 'row',
    gap: 12,
  },
  saveButton: {
    flex: 1,
    flexDirection: 'row',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  actionButtonFooter: {
    flex: 1,
    flexDirection: 'row',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 2,
  },
  actionButtonFooterText: {
    fontSize: 15,
    fontWeight: '600',
  },
  errorText: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 40,
  },
});
