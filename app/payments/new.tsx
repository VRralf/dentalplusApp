import { Colors } from '@/constants/Colors';
import { dummyBudgets, dummyPatients, dummyTreatments } from '@/data/dummy';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

type PaymentMethod = 'cash' | 'debit' | 'credit' | 'transfer' | 'insurance';

export default function NewPaymentScreen() {
  const { patientId } = useLocalSearchParams();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme];

  const patient = dummyPatients.find(p => p.id === patientId);
  const patientTreatments = dummyTreatments.filter(t => t.patientId === patientId);
  const patientBudgets = dummyBudgets.filter(b => b.patientId === patientId && (b.status === 'accepted' || b.status === 'sent'));

  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState<PaymentMethod>('cash');
  const [concept, setConcept] = useState('');
  const [notes, setNotes] = useState('');
  const [selectedSource, setSelectedSource] = useState<'treatment' | 'budget' | 'other'>('other');
  const [selectedItemId, setSelectedItemId] = useState('');
  const [installments, setInstallments] = useState('1');

  // Calcular totales
  const totalTreatments = patientTreatments.reduce((sum, t) => sum + t.cost, 0);
  const totalBudgets = patientBudgets.reduce((sum, b) => sum + b.total, 0);
  const totalDebt = totalTreatments + totalBudgets;

  const paymentMethods = [
    { id: 'cash', label: 'Efectivo', icon: 'cash-outline' },
    { id: 'debit', label: 'Débito', icon: 'card-outline' },
    { id: 'credit', label: 'Crédito', icon: 'card' },
    { id: 'transfer', label: 'Transferencia', icon: 'swap-horizontal-outline' },
    { id: 'insurance', label: 'Obra Social', icon: 'medical-outline' },
  ];

  const handleSave = () => {
    if (!amount || parseFloat(amount) <= 0) {
      Alert.alert('Error', 'Ingresa un monto válido');
      return;
    }

    if (!concept.trim()) {
      Alert.alert('Error', 'Ingresa un concepto para el pago');
      return;
    }

    Alert.alert(
      'Pago registrado',
      `Se registró el pago de $${parseFloat(amount).toLocaleString('es-AR')}`,
      [{ text: 'OK', onPress: () => router.back() }]
    );
  };

  const quickAmounts = [5000, 10000, 15000, 25000, 50000, 100000];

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
          <Text style={[styles.headerTitle, { color: colors.text }]}>Registrar Pago</Text>
          <Text style={[styles.headerSubtitle, { color: colors.textSecondary }]}>
            {patient.firstName} {patient.lastName}
          </Text>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Resumen de deuda */}
        {totalDebt > 0 && (
          <View style={[styles.debtCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={styles.debtHeader}>
              <Ionicons name="alert-circle" size={24} color={colors.warning} />
              <Text style={[styles.debtLabel, { color: colors.textSecondary }]}>
                Saldo pendiente
              </Text>
            </View>
            <Text style={[styles.debtAmount, { color: colors.text }]}>
              ${totalDebt.toLocaleString('es-AR')}
            </Text>
            <View style={styles.debtDetails}>
              {totalTreatments > 0 && (
                <Text style={[styles.debtDetail, { color: colors.textSecondary }]}>
                  Tratamientos: ${totalTreatments.toLocaleString('es-AR')}
                </Text>
              )}
              {totalBudgets > 0 && (
                <Text style={[styles.debtDetail, { color: colors.textSecondary }]}>
                  Presupuestos: ${totalBudgets.toLocaleString('es-AR')}
                </Text>
              )}
            </View>
          </View>
        )}

        {/* Monto */}
        <View style={[styles.section, { backgroundColor: colors.card }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Monto del Pago</Text>
          
          <View style={styles.amountContainer}>
            <Text style={[styles.currencySymbol, { color: colors.textSecondary }]}>$</Text>
            <TextInput
              style={[styles.amountInput, { 
                backgroundColor: colors.backgroundSecondary,
                color: colors.text,
                borderColor: colors.border,
              }]}
              value={amount}
              onChangeText={setAmount}
              keyboardType="numeric"
              placeholder="0"
              placeholderTextColor={colors.textSecondary}
            />
          </View>

          <View style={styles.quickAmountsContainer}>
            <Text style={[styles.quickAmountsLabel, { color: colors.textSecondary }]}>
              Montos rápidos:
            </Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.quickAmountsScroll}>
              {quickAmounts.map((quickAmount) => (
                <Pressable
                  key={quickAmount}
                  style={[styles.quickAmountChip, { 
                    backgroundColor: colors.backgroundSecondary,
                    borderColor: colors.border,
                  }]}
                  onPress={() => setAmount(quickAmount.toString())}
                >
                  <Text style={[styles.quickAmountText, { color: colors.text }]}>
                    ${(quickAmount / 1000).toFixed(0)}k
                  </Text>
                </Pressable>
              ))}
              {totalDebt > 0 && (
                <Pressable
                  style={[styles.quickAmountChip, { 
                    backgroundColor: colors.tint,
                    borderColor: colors.tint,
                  }]}
                  onPress={() => setAmount(totalDebt.toString())}
                >
                  <Text style={styles.quickAmountTextHighlight}>
                    Pagar todo
                  </Text>
                </Pressable>
              )}
            </ScrollView>
          </View>
        </View>

        {/* Método de pago */}
        <View style={[styles.section, { backgroundColor: colors.card }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Método de Pago</Text>
          
          <View style={styles.methodsGrid}>
            {paymentMethods.map((pm) => (
              <Pressable
                key={pm.id}
                style={[
                  styles.methodCard,
                  { 
                    backgroundColor: method === pm.id ? colors.tint : colors.backgroundSecondary,
                    borderColor: method === pm.id ? colors.tint : colors.border,
                  }
                ]}
                onPress={() => setMethod(pm.id as PaymentMethod)}
              >
                <Ionicons 
                  name={pm.icon as any} 
                  size={28} 
                  color={method === pm.id ? '#fff' : colors.text} 
                />
                <Text style={[
                  styles.methodLabel,
                  { color: method === pm.id ? '#fff' : colors.text }
                ]}>
                  {pm.label}
                </Text>
              </Pressable>
            ))}
          </View>

          {method === 'credit' && (
            <View style={styles.installmentsContainer}>
              <Text style={[styles.inputLabel, { color: colors.text }]}>
                Cuotas
              </Text>
              <View style={styles.installmentsButtons}>
                {['1', '3', '6', '12'].map((inst) => (
                  <Pressable
                    key={inst}
                    style={[
                      styles.installmentButton,
                      { 
                        backgroundColor: installments === inst ? colors.tint : colors.backgroundSecondary,
                        borderColor: colors.border,
                      }
                    ]}
                    onPress={() => setInstallments(inst)}
                  >
                    <Text style={[
                      styles.installmentText,
                      { color: installments === inst ? '#fff' : colors.text }
                    ]}>
                      {inst}x
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>
          )}
        </View>

        {/* Vinculación (opcional) */}
        <View style={[styles.section, { backgroundColor: colors.card }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Vincular a</Text>
          
          <View style={styles.sourceButtons}>
            <Pressable
              style={[
                styles.sourceButton,
                { 
                  backgroundColor: selectedSource === 'treatment' ? colors.tint : colors.backgroundSecondary,
                  borderColor: colors.border,
                }
              ]}
              onPress={() => setSelectedSource('treatment')}
            >
              <Text style={[
                styles.sourceButtonText,
                { color: selectedSource === 'treatment' ? '#fff' : colors.text }
              ]}>
                Tratamiento
              </Text>
            </Pressable>
            <Pressable
              style={[
                styles.sourceButton,
                { 
                  backgroundColor: selectedSource === 'budget' ? colors.tint : colors.backgroundSecondary,
                  borderColor: colors.border,
                }
              ]}
              onPress={() => setSelectedSource('budget')}
            >
              <Text style={[
                styles.sourceButtonText,
                { color: selectedSource === 'budget' ? '#fff' : colors.text }
              ]}>
                Presupuesto
              </Text>
            </Pressable>
            <Pressable
              style={[
                styles.sourceButton,
                { 
                  backgroundColor: selectedSource === 'other' ? colors.tint : colors.backgroundSecondary,
                  borderColor: colors.border,
                }
              ]}
              onPress={() => setSelectedSource('other')}
            >
              <Text style={[
                styles.sourceButtonText,
                { color: selectedSource === 'other' ? '#fff' : colors.text }
              ]}>
                Otro
              </Text>
            </Pressable>
          </View>

          {selectedSource === 'treatment' && patientTreatments.length > 0 && (
            <ScrollView style={styles.itemsList} nestedScrollEnabled>
              {patientTreatments.map((treatment) => (
                <Pressable
                  key={treatment.id}
                  style={[
                    styles.itemCard,
                    { 
                      backgroundColor: selectedItemId === treatment.id ? colors.tint : colors.backgroundSecondary,
                      borderColor: colors.border,
                    }
                  ]}
                  onPress={() => {
                    setSelectedItemId(treatment.id);
                    setConcept(`Pago por ${treatment.type} - ${treatment.description}`);
                    setAmount(treatment.cost.toString());
                  }}
                >
                  <View style={styles.itemInfo}>
                    <Text style={[
                      styles.itemName,
                      { color: selectedItemId === treatment.id ? '#fff' : colors.text }
                    ]}>
                      {treatment.type}
                    </Text>
                    <Text style={[
                      styles.itemDetail,
                      { color: selectedItemId === treatment.id ? 'rgba(255,255,255,0.8)' : colors.textSecondary }
                    ]}>
                      {treatment.date}
                    </Text>
                  </View>
                  <Text style={[
                    styles.itemPrice,
                    { color: selectedItemId === treatment.id ? '#fff' : colors.tint }
                  ]}>
                    ${treatment.cost.toLocaleString('es-AR')}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>
          )}

          {selectedSource === 'budget' && patientBudgets.length > 0 && (
            <ScrollView style={styles.itemsList} nestedScrollEnabled>
              {patientBudgets.map((budget) => (
                <Pressable
                  key={budget.id}
                  style={[
                    styles.itemCard,
                    { 
                      backgroundColor: selectedItemId === budget.id ? colors.tint : colors.backgroundSecondary,
                      borderColor: colors.border,
                    }
                  ]}
                  onPress={() => {
                    setSelectedItemId(budget.id);
                    setConcept(`Pago de presupuesto #${budget.id}`);
                    setAmount(budget.total.toString());
                  }}
                >
                  <View style={styles.itemInfo}>
                    <Text style={[
                      styles.itemName,
                      { color: selectedItemId === budget.id ? '#fff' : colors.text }
                    ]}>
                      Presupuesto #{budget.id}
                    </Text>
                    <Text style={[
                      styles.itemDetail,
                      { color: selectedItemId === budget.id ? 'rgba(255,255,255,0.8)' : colors.textSecondary }
                    ]}>
                      {budget.date} - {budget.items.length} tratamiento(s)
                    </Text>
                  </View>
                  <Text style={[
                    styles.itemPrice,
                    { color: selectedItemId === budget.id ? '#fff' : colors.tint }
                  ]}>
                    ${budget.total.toLocaleString('es-AR')}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>
          )}
        </View>

        {/* Concepto */}
        <View style={[styles.section, { backgroundColor: colors.card }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Concepto</Text>
          <TextInput
            style={[styles.input, { 
              backgroundColor: colors.backgroundSecondary,
              color: colors.text,
              borderColor: colors.border,
            }]}
            value={concept}
            onChangeText={setConcept}
            placeholder="Ej: Pago por limpieza dental"
            placeholderTextColor={colors.textSecondary}
          />
        </View>

        {/* Notas */}
        <View style={[styles.section, { backgroundColor: colors.card }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Notas (opcional)</Text>
          <TextInput
            style={[styles.textarea, { 
              backgroundColor: colors.backgroundSecondary,
              color: colors.text,
              borderColor: colors.border,
            }]}
            value={notes}
            onChangeText={setNotes}
            placeholder="Observaciones adicionales..."
            placeholderTextColor={colors.textSecondary}
            multiline
            numberOfLines={3}
            textAlignVertical="top"
          />
        </View>

        {/* Resumen del pago */}
        {amount && parseFloat(amount) > 0 && (
          <View style={[styles.summarySection, { backgroundColor: colors.card }]}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Resumen</Text>
            
            <View style={styles.summaryRow}>
              <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>
                Monto a pagar:
              </Text>
              <Text style={[styles.summaryValue, { color: colors.text }]}>
                ${parseFloat(amount).toLocaleString('es-AR')}
              </Text>
            </View>

            {totalDebt > 0 && (
              <>
                <View style={styles.summaryRow}>
                  <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>
                    Saldo actual:
                  </Text>
                  <Text style={[styles.summaryValue, { color: colors.text }]}>
                    ${totalDebt.toLocaleString('es-AR')}
                  </Text>
                </View>

                <View style={[styles.summaryRow, { borderTopColor: colors.border, borderTopWidth: 1, paddingTop: 12, marginTop: 8 }]}>
                  <Text style={[styles.summaryLabel, { color: colors.textSecondary, fontWeight: '600' }]}>
                    Saldo restante:
                  </Text>
                  <Text style={[styles.totalValue, { 
                    color: (totalDebt - parseFloat(amount)) <= 0 ? colors.success : colors.warning 
                  }]}>
                    ${Math.max(0, totalDebt - parseFloat(amount)).toLocaleString('es-AR')}
                  </Text>
                </View>
              </>
            )}
          </View>
        )}

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Botón Guardar */}
      <View style={[styles.footer, { 
        backgroundColor: colors.card,
        borderTopColor: colors.border,
      }]}>
        <Pressable
          style={[styles.saveButton, { backgroundColor: colors.tint }]}
          onPress={handleSave}
        >
          <Ionicons name="checkmark-circle" size={24} color="#fff" />
          <Text style={styles.saveButtonText}>Registrar Pago</Text>
        </Pressable>
      </View>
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
  debtCard: {
    margin: 16,
    marginBottom: 0,
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
  },
  debtHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  debtLabel: {
    fontSize: 14,
    fontWeight: '500',
  },
  debtAmount: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  debtDetails: {
    gap: 4,
  },
  debtDetail: {
    fontSize: 13,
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
  },
  amountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  currencySymbol: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  amountInput: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    fontSize: 28,
    fontWeight: 'bold',
    borderWidth: 1,
  },
  quickAmountsContainer: {
    gap: 8,
  },
  quickAmountsLabel: {
    fontSize: 13,
  },
  quickAmountsScroll: {
    marginTop: 4,
  },
  quickAmountChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
  },
  quickAmountText: {
    fontSize: 14,
    fontWeight: '600',
  },
  quickAmountTextHighlight: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  methodsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  methodCard: {
    width: '30%',
    aspectRatio: 1.2,
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 2,
  },
  methodLabel: {
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
  installmentsContainer: {
    marginTop: 8,
    gap: 8,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '500',
  },
  installmentsButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  installmentButton: {
    flex: 1,
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
  },
  installmentText: {
    fontSize: 14,
    fontWeight: '600',
  },
  sourceButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  sourceButton: {
    flex: 1,
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
  },
  sourceButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  itemsList: {
    maxHeight: 200,
    marginTop: 8,
  },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 8,
    gap: 12,
  },
  itemInfo: {
    flex: 1,
    gap: 4,
  },
  itemName: {
    fontSize: 15,
    fontWeight: '600',
  },
  itemDetail: {
    fontSize: 12,
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: 'bold',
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
    minHeight: 80,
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
  totalValue: {
    fontSize: 18,
    fontWeight: 'bold',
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
