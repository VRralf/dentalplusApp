import { Colors } from '@/constants/Colors';
import { dummyPatients } from '@/data/dummy';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

const treatmentTypes = [
  'Consulta',
  'Limpieza dental',
  'Empaste',
  'Endodoncia',
  'Extracción',
  'Ortodoncia',
  'Blanqueamiento',
  'Implante',
  'Corona',
  'Prótesis',
  'Cirugía',
  'Periodoncia',
];

// Dientes según notación FDI (internacional)
const teethNumbers = [
  // Cuadrante 1 (superior derecho)
  { number: '11', name: 'Incisivo central' },
  { number: '12', name: 'Incisivo lateral' },
  { number: '13', name: 'Canino' },
  { number: '14', name: 'Primer premolar' },
  { number: '15', name: 'Segundo premolar' },
  { number: '16', name: 'Primer molar' },
  { number: '17', name: 'Segundo molar' },
  { number: '18', name: 'Tercer molar' },
  // Cuadrante 2 (superior izquierdo)
  { number: '21', name: 'Incisivo central' },
  { number: '22', name: 'Incisivo lateral' },
  { number: '23', name: 'Canino' },
  { number: '24', name: 'Primer premolar' },
  { number: '25', name: 'Segundo premolar' },
  { number: '26', name: 'Primer molar' },
  { number: '27', name: 'Segundo molar' },
  { number: '28', name: 'Tercer molar' },
  // Cuadrante 3 (inferior izquierdo)
  { number: '31', name: 'Incisivo central' },
  { number: '32', name: 'Incisivo lateral' },
  { number: '33', name: 'Canino' },
  { number: '34', name: 'Primer premolar' },
  { number: '35', name: 'Segundo premolar' },
  { number: '36', name: 'Primer molar' },
  { number: '37', name: 'Segundo molar' },
  { number: '38', name: 'Tercer molar' },
  // Cuadrante 4 (inferior derecho)
  { number: '41', name: 'Incisivo central' },
  { number: '42', name: 'Incisivo lateral' },
  { number: '43', name: 'Canino' },
  { number: '44', name: 'Primer premolar' },
  { number: '45', name: 'Segundo premolar' },
  { number: '46', name: 'Primer molar' },
  { number: '47', name: 'Segundo molar' },
  { number: '48', name: 'Tercer molar' },
];

// Costos sugeridos comunes
const commonCosts = [
  { label: '$15.000', value: '15000' },
  { label: '$30.000', value: '30000' },
  { label: '$50.000', value: '50000' },
  { label: '$75.000', value: '75000' },
  { label: '$100.000', value: '100000' },
  { label: '$150.000', value: '150000' },
];

export default function NewTreatmentScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme];

  const patient = dummyPatients.find(p => p.id === id);

  // Fecha actual como default
  const today = new Date();
  const [selectedDay, setSelectedDay] = useState(today.getDate().toString());
  const [selectedMonth, setSelectedMonth] = useState((today.getMonth() + 1).toString());
  const [selectedYear, setSelectedYear] = useState(today.getFullYear().toString());
  
  const [treatmentType, setTreatmentType] = useState('');
  const [selectedTooth, setSelectedTooth] = useState('');
  const [description, setDescription] = useState('');
  const [materials, setMaterials] = useState('');
  const [cost, setCost] = useState('');
  const [notes, setNotes] = useState('');

  const [showDayPicker, setShowDayPicker] = useState(false);
  const [showMonthPicker, setShowMonthPicker] = useState(false);
  const [showYearPicker, setShowYearPicker] = useState(false);
  const [showTreatmentPicker, setShowTreatmentPicker] = useState(false);
  const [showToothPicker, setShowToothPicker] = useState(false);

  // Generar opciones de fecha
  const days = Array.from({ length: 31 }, (_, i) => (i + 1).toString());
  const months = [
    { value: '1', label: 'Enero' },
    { value: '2', label: 'Febrero' },
    { value: '3', label: 'Marzo' },
    { value: '4', label: 'Abril' },
    { value: '5', label: 'Mayo' },
    { value: '6', label: 'Junio' },
    { value: '7', label: 'Julio' },
    { value: '8', label: 'Agosto' },
    { value: '9', label: 'Septiembre' },
    { value: '10', label: 'Octubre' },
    { value: '11', label: 'Noviembre' },
    { value: '12', label: 'Diciembre' },
  ];
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 5 }, (_, i) => (currentYear - i).toString());

  const handleSave = () => {
    if (!treatmentType.trim()) {
      Alert.alert('Error', 'Debe seleccionar un tipo de tratamiento');
      return;
    }
    if (!description.trim()) {
      Alert.alert('Error', 'Debe ingresar una descripción');
      return;
    }

    Alert.alert(
      'Tratamiento registrado',
      `El tratamiento ha sido registrado para ${patient?.firstName} ${patient?.lastName}`,
      [
        {
          text: 'OK',
          onPress: () => router.back(),
        },
      ]
    );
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
      <View style={[styles.header, { backgroundColor: colors.card }]}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="close" size={28} color={colors.text} />
        </Pressable>
        <View style={styles.headerContent}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Nuevo Tratamiento</Text>
          <Text style={[styles.headerSubtitle, { color: colors.textSecondary }]}>
            {patient.firstName} {patient.lastName}
          </Text>
        </View>
        <Pressable onPress={handleSave} style={styles.saveButton}>
          <Text style={[styles.saveButtonText, { color: colors.tint }]}>Guardar</Text>
        </Pressable>
      </View>

      <ScrollView style={styles.content}>
        {/* Fecha */}
        <View style={styles.section}>
          <Text style={[styles.label, { color: colors.text }]}>Fecha del tratamiento</Text>
          <View style={styles.dateRow}>
            {/* Día */}
            <View style={styles.dateField}>
              <Text style={[styles.dateFieldLabel, { color: colors.textSecondary }]}>Día</Text>
              <Pressable
                style={[styles.dateInput, { backgroundColor: colors.card, borderColor: colors.border }]}
                onPress={() => {
                  setShowDayPicker(!showDayPicker);
                  setShowMonthPicker(false);
                  setShowYearPicker(false);
                }}
              >
                <Text style={[styles.dateInputText, { color: colors.text }]}>{selectedDay}</Text>
                <Ionicons name="chevron-down" size={16} color={colors.textSecondary} />
              </Pressable>
              {showDayPicker && (
                <View style={[styles.pickerContainer, { backgroundColor: colors.card, borderColor: colors.border, zIndex: 3 }]}>
                  <ScrollView style={styles.pickerScroll} nestedScrollEnabled>
                    {days.map((day) => (
                      <Pressable
                        key={day}
                        style={[
                          styles.pickerItemSimple,
                          selectedDay === day && { backgroundColor: colors.tint + '20' }
                        ]}
                        onPress={() => {
                          setSelectedDay(day);
                          setShowDayPicker(false);
                        }}
                      >
                        <Text style={[styles.pickerItemText, { color: colors.text }]}>{day}</Text>
                      </Pressable>
                    ))}
                  </ScrollView>
                </View>
              )}
            </View>

            {/* Mes */}
            <View style={[styles.dateField, { flex: 2 }]}>
              <Text style={[styles.dateFieldLabel, { color: colors.textSecondary }]}>Mes</Text>
              <Pressable
                style={[styles.dateInput, { backgroundColor: colors.card, borderColor: colors.border }]}
                onPress={() => {
                  setShowMonthPicker(!showMonthPicker);
                  setShowDayPicker(false);
                  setShowYearPicker(false);
                }}
              >
                <Text style={[styles.dateInputText, { color: colors.text }]}>
                  {months.find(m => m.value === selectedMonth)?.label}
                </Text>
                <Ionicons name="chevron-down" size={16} color={colors.textSecondary} />
              </Pressable>
              {showMonthPicker && (
                <View style={[styles.pickerContainer, { backgroundColor: colors.card, borderColor: colors.border, zIndex: 2 }]}>
                  <ScrollView style={styles.pickerScroll} nestedScrollEnabled>
                    {months.map((month) => (
                      <Pressable
                        key={month.value}
                        style={[
                          styles.pickerItemSimple,
                          selectedMonth === month.value && { backgroundColor: colors.tint + '20' }
                        ]}
                        onPress={() => {
                          setSelectedMonth(month.value);
                          setShowMonthPicker(false);
                        }}
                      >
                        <Text style={[styles.pickerItemText, { color: colors.text }]}>{month.label}</Text>
                      </Pressable>
                    ))}
                  </ScrollView>
                </View>
              )}
            </View>

            {/* Año */}
            <View style={styles.dateField}>
              <Text style={[styles.dateFieldLabel, { color: colors.textSecondary }]}>Año</Text>
              <Pressable
                style={[styles.dateInput, { backgroundColor: colors.card, borderColor: colors.border }]}
                onPress={() => {
                  setShowYearPicker(!showYearPicker);
                  setShowDayPicker(false);
                  setShowMonthPicker(false);
                }}
              >
                <Text style={[styles.dateInputText, { color: colors.text }]}>{selectedYear}</Text>
                <Ionicons name="chevron-down" size={16} color={colors.textSecondary} />
              </Pressable>
              {showYearPicker && (
                <View style={[styles.pickerContainer, { backgroundColor: colors.card, borderColor: colors.border, zIndex: 1 }]}>
                  <ScrollView style={styles.pickerScroll} nestedScrollEnabled>
                    {years.map((year) => (
                      <Pressable
                        key={year}
                        style={[
                          styles.pickerItemSimple,
                          selectedYear === year && { backgroundColor: colors.tint + '20' }
                        ]}
                        onPress={() => {
                          setSelectedYear(year);
                          setShowYearPicker(false);
                        }}
                      >
                        <Text style={[styles.pickerItemText, { color: colors.text }]}>{year}</Text>
                      </Pressable>
                    ))}
                  </ScrollView>
                </View>
              )}
            </View>
          </View>
        </View>

        {/* Tipo de tratamiento */}
        <View style={styles.section}>
          <Text style={[styles.label, { color: colors.text }]}>Tipo de tratamiento *</Text>
          <Pressable
            style={[styles.input, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={() => setShowTreatmentPicker(!showTreatmentPicker)}
          >
            <Text style={[styles.inputText, { color: treatmentType ? colors.text : colors.textSecondary }]}>
              {treatmentType || 'Seleccionar tratamiento'}
            </Text>
            <Ionicons name="chevron-down" size={20} color={colors.textSecondary} />
          </Pressable>

          {showTreatmentPicker && (
            <View style={[styles.pickerContainer, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <ScrollView style={styles.pickerScroll} nestedScrollEnabled>
                {treatmentTypes.map((type) => (
                  <Pressable
                    key={type}
                    style={[
                      styles.pickerItemSimple,
                      treatmentType === type && { backgroundColor: colors.tint + '20' }
                    ]}
                    onPress={() => {
                      setTreatmentType(type);
                      setShowTreatmentPicker(false);
                    }}
                  >
                    <Text style={[styles.pickerItemText, { color: colors.text }]}>{type}</Text>
                    {treatmentType === type && (
                      <Ionicons name="checkmark" size={20} color={colors.tint} />
                    )}
                  </Pressable>
                ))}
              </ScrollView>
            </View>
          )}
        </View>

        {/* Diente */}
        <View style={styles.section}>
          <Text style={[styles.label, { color: colors.text }]}>Diente afectado (opcional)</Text>
          <Pressable
            style={[styles.input, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={() => setShowToothPicker(!showToothPicker)}
          >
            <Text style={[styles.inputText, { color: selectedTooth ? colors.text : colors.textSecondary }]}>
              {selectedTooth 
                ? `${selectedTooth} - ${teethNumbers.find(t => t.number === selectedTooth)?.name}`
                : 'Seleccionar diente'
              }
            </Text>
            <Ionicons name="chevron-down" size={20} color={colors.textSecondary} />
          </Pressable>

          {showToothPicker && (
            <View style={[styles.pickerContainer, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <ScrollView style={styles.pickerScroll} nestedScrollEnabled>
                {teethNumbers.map((tooth) => (
                  <Pressable
                    key={tooth.number}
                    style={[
                      styles.pickerItemSimple,
                      selectedTooth === tooth.number && { backgroundColor: colors.tint + '20' }
                    ]}
                    onPress={() => {
                      setSelectedTooth(tooth.number);
                      setShowToothPicker(false);
                    }}
                  >
                    <Text style={[styles.pickerItemText, { color: colors.text }]}>
                      {tooth.number} - {tooth.name}
                    </Text>
                    {selectedTooth === tooth.number && (
                      <Ionicons name="checkmark" size={20} color={colors.tint} />
                    )}
                  </Pressable>
                ))}
              </ScrollView>
            </View>
          )}
        </View>

        {/* Descripción */}
        <View style={styles.section}>
          <Text style={[styles.label, { color: colors.text }]}>Descripción detallada *</Text>
          <TextInput
            style={[
              styles.input,
              styles.textArea,
              { backgroundColor: colors.card, borderColor: colors.border, color: colors.text }
            ]}
            placeholder="Descripción del procedimiento realizado"
            placeholderTextColor={colors.textSecondary}
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        {/* Materiales */}
        <View style={styles.section}>
          <Text style={[styles.label, { color: colors.text }]}>Materiales utilizados</Text>
          <TextInput
            style={[
              styles.input,
              styles.textArea,
              { backgroundColor: colors.card, borderColor: colors.border, color: colors.text }
            ]}
            placeholder="Materiales, medicamentos, etc."
            placeholderTextColor={colors.textSecondary}
            value={materials}
            onChangeText={setMaterials}
            multiline
            numberOfLines={3}
            textAlignVertical="top"
          />
        </View>

        {/* Costo */}
        <View style={styles.section}>
          <Text style={[styles.label, { color: colors.text }]}>Costo del tratamiento</Text>
          
          {/* Chips de costos sugeridos */}
          <View style={styles.chipsContainer}>
            {commonCosts.map((item) => (
              <Pressable
                key={item.value}
                style={[
                  styles.chip,
                  { borderColor: colors.border },
                  cost === item.value && { backgroundColor: colors.tint, borderColor: colors.tint }
                ]}
                onPress={() => setCost(item.value)}
              >
                <Text
                  style={[
                    styles.chipText,
                    { color: colors.text },
                    cost === item.value && { color: '#FFF' }
                  ]}
                >
                  {item.label}
                </Text>
              </Pressable>
            ))}
          </View>

          {/* Input manual */}
          <View style={[styles.input, { backgroundColor: colors.card, borderColor: colors.border, marginTop: 12 }]}>
            <Text style={[styles.currencySymbol, { color: colors.text }]}>$</Text>
            <TextInput
              style={[styles.costInput, { color: colors.text }]}
              placeholder="O ingrese otro monto"
              placeholderTextColor={colors.textSecondary}
              value={cost}
              onChangeText={setCost}
              keyboardType="numeric"
            />
          </View>
        </View>

        {/* Notas */}
        <View style={styles.section}>
          <Text style={[styles.label, { color: colors.text }]}>Notas adicionales</Text>
          <TextInput
            style={[
              styles.input,
              styles.textArea,
              { backgroundColor: colors.card, borderColor: colors.border, color: colors.text }
            ]}
            placeholder="Observaciones, complicaciones, recomendaciones..."
            placeholderTextColor={colors.textSecondary}
            value={notes}
            onChangeText={setNotes}
            multiline
            numberOfLines={3}
            textAlignVertical="top"
          />
        </View>

        {/* Info */}
        <View style={[styles.infoBox, { backgroundColor: colors.info + '20', borderColor: colors.info }]}>
          <Ionicons name="information-circle" size={20} color={colors.info} />
          <Text style={[styles.infoText, { color: colors.text }]}>
            Este tratamiento se agregará al historial clínico del paciente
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
  headerContent: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  headerSubtitle: {
    fontSize: 13,
    marginTop: 2,
  },
  saveButton: {
    padding: 4,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  section: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
  },
  inputText: {
    fontSize: 16,
    flex: 1,
  },
  textArea: {
    height: 100,
    paddingTop: 14,
    alignItems: 'flex-start',
  },
  currencySymbol: {
    fontSize: 18,
    fontWeight: '600',
    marginRight: 8,
  },
  costInput: {
    flex: 1,
    fontSize: 16,
  },
  pickerContainer: {
    marginTop: 8,
    borderWidth: 1,
    borderRadius: 12,
    maxHeight: 200,
    overflow: 'hidden',
  },
  pickerScroll: {
    maxHeight: 200,
  },
  pickerItemSimple: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  pickerItemText: {
    fontSize: 16,
    fontWeight: '500',
  },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    marginTop: 8,
    gap: 8,
  },
  infoText: {
    fontSize: 13,
    flex: 1,
  },
  spacer: {
    height: 40,
  },
  errorText: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 40,
  },
  dateRow: {
    flexDirection: 'row',
    gap: 12,
  },
  dateField: {
    flex: 1,
  },
  dateFieldLabel: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 6,
  },
  dateInput: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 12,
  },
  dateInputText: {
    fontSize: 15,
    fontWeight: '500',
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    backgroundColor: 'transparent',
  },
  chipText: {
    fontSize: 14,
    fontWeight: '600',
  },
});
