import { Colors } from '@/constants/Colors';
import { TreatmentTemplate, treatmentTemplates } from '@/data/clinicConfig';
import { dummyPatients } from '@/data/dummy';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

type BudgetItem = {
  id: string;
  treatmentId: string;
  name: string;
  quantity: number;
  unitPrice: number;
  total: number;
  duration: number;
};

export default function NewBudgetScreen() {
  const { patientId } = useLocalSearchParams();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme];

  const patient = dummyPatients.find(p => p.id === patientId);

  const [items, setItems] = useState<BudgetItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [notes, setNotes] = useState('');
  const [validDays, setValidDays] = useState('30');
  const [discount, setDiscount] = useState('0');

  // Filtrar tratamientos por búsqueda
  const filteredTreatments = treatmentTemplates.filter(treatment => 
    treatment.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    treatment.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Agrupar por categoría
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
    setSearchQuery(''); // Limpiar búsqueda al agregar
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
  const totalDuration = items.reduce((sum, item) => sum + (item.duration * item.quantity), 0);

  const handleSave = () => {
    // Aquí se guardaría el presupuesto
    console.log('Presupuesto guardado:', {
      patientId,
      items,
      subtotal,
      discount: parseFloat(discount),
      total,
      notes,
      validDays: parseInt(validDays),
    });
    router.back();
  };

  if (!patient) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Text style={[styles.errorText, { color: colors.text }]}>Paciente no encontrado</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </Pressable>
        <View style={styles.headerContent}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Nuevo Presupuesto</Text>
          <Text style={[styles.headerSubtitle, { color: colors.textSecondary }]}>
            {patient.firstName} {patient.lastName}
          </Text>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Selector de Tratamientos */}
        <View style={[styles.section, { backgroundColor: colors.card }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Agregar Tratamientos</Text>
          
          {/* Buscador */}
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

          {/* Lista de tratamientos agrupados por categoría */}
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
                      {treatment.description && (
                        <Text style={[styles.treatmentDescription, { color: colors.textSecondary }]} numberOfLines={1}>
                          {treatment.description}
                        </Text>
                      )}
                      <View style={styles.treatmentMeta}>
                        <View style={styles.metaItem}>
                          <Ionicons name="time-outline" size={14} color={colors.textSecondary} />
                          <Text style={[styles.metaText, { color: colors.textSecondary }]}>
                            {treatment.estimatedDuration} min
                          </Text>
                        </View>
                        <Text style={[styles.treatmentPriceList, { color: colors.tint }]}>
                          ${treatment.defaultPrice.toLocaleString('es-AR')}
                        </Text>
                      </View>
                    </View>
                    <Ionicons name="add-circle" size={28} color={colors.tint} />
                  </Pressable>
                ))}
              </View>
            ))}
            
            {filteredTreatments.length === 0 && (
              <View style={styles.noResults}>
                <Ionicons name="search-outline" size={40} color={colors.textSecondary} />
                <Text style={[styles.noResultsText, { color: colors.textSecondary }]}>
                  No se encontraron tratamientos
                </Text>
              </View>
            )}
          </ScrollView>
        </View>

        {/* Items del Presupuesto */}
        {items.length > 0 && (
          <View style={[styles.section, { backgroundColor: colors.card }]}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Tratamientos Incluidos</Text>
            
            {items.map((item) => (
              <View key={item.id} style={[styles.itemCard, { 
                backgroundColor: colors.backgroundSecondary,
                borderColor: colors.border,
              }]}>
                <View style={styles.itemHeader}>
                  <Text style={[styles.itemName, { color: colors.text }]}>{item.name}</Text>
                  <Pressable onPress={() => removeItem(item.id)}>
                    <Ionicons name="close-circle" size={24} color={colors.error} />
                  </Pressable>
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
                  </View>

                  <View style={styles.itemDetailRow}>
                    <Text style={[styles.itemLabel, { color: colors.textSecondary }]}>
                      Duración:
                    </Text>
                    <Text style={[styles.itemValue, { color: colors.text }]}>
                      {item.duration * item.quantity} min
                    </Text>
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
        )}

        {/* Descuento y Validez */}
        {items.length > 0 && (
          <View style={[styles.section, { backgroundColor: colors.card }]}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Opciones</Text>
            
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

            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: colors.text }]}>
                Validez (días)
              </Text>
              <TextInput
                style={[styles.input, { 
                  backgroundColor: colors.backgroundSecondary,
                  color: colors.text,
                  borderColor: colors.border,
                }]}
                value={validDays}
                onChangeText={setValidDays}
                keyboardType="numeric"
                placeholder="30"
                placeholderTextColor={colors.textSecondary}
              />
            </View>
          </View>
        )}

        {/* Notas */}
        {items.length > 0 && (
          <View style={[styles.section, { backgroundColor: colors.card }]}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Notas</Text>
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
          </View>
        )}

        {/* Resumen Total */}
        {items.length > 0 && (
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

            <View style={styles.summaryRow}>
              <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>
                Duración estimada:
              </Text>
              <Text style={[styles.summaryValue, { color: colors.text }]}>
                {totalDuration} min
              </Text>
            </View>

            <View style={[styles.totalRow, { borderTopColor: colors.border }]}>
              <Text style={[styles.totalLabel, { color: colors.text }]}>
                Total:
              </Text>
              <Text style={[styles.totalValue, { color: colors.tint }]}>
                ${total.toLocaleString('es-AR')}
              </Text>
            </View>
          </View>
        )}

        {items.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="document-text-outline" size={64} color={colors.textSecondary} />
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
              Agrega tratamientos para crear el presupuesto
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Botón Guardar */}
      {items.length > 0 && (
        <View style={[styles.footer, { 
          backgroundColor: colors.card,
          borderTopColor: colors.border,
        }]}>
          <Pressable
            style={[styles.saveButton, { backgroundColor: colors.tint }]}
            onPress={handleSave}
          >
            <Ionicons name="checkmark-circle" size={24} color="#fff" />
            <Text style={styles.saveButtonText}>Guardar Presupuesto</Text>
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
    marginBottom: 100,
    padding: 16,
    borderRadius: 12,
    gap: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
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
    maxHeight: 400,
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
    gap: 4,
  },
  treatmentNameList: {
    fontSize: 15,
    fontWeight: '600',
  },
  treatmentDescription: {
    fontSize: 12,
  },
  treatmentMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 12,
  },
  treatmentPriceList: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  noResults: {
    alignItems: 'center',
    paddingVertical: 40,
    gap: 8,
  },
  noResultsText: {
    fontSize: 14,
  },
  treatmentsScroll: {
    marginTop: 8,
  },
  treatmentChip: {
    padding: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginRight: 8,
    borderWidth: 1,
    minWidth: 140,
  },
  treatmentName: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  treatmentPrice: {
    fontSize: 12,
    fontWeight: '500',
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
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    gap: 12,
  },
  emptyText: {
    fontSize: 15,
    textAlign: 'center',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    borderTopWidth: 1,
  },
  saveButton: {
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
  errorText: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 40,
  },
});
