import { Colors } from '@/constants/Colors';
import { dummyPatients } from '@/data/dummy';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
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
  'Revisión',
  'Urgencia',
];

const durations = [15, 30, 45, 60, 90, 120];

// Generar próximos 30 días
const generateDates = () => {
  const dates = [];
  const today = new Date(2025, 10, 16); // 16 noviembre 2025
  for (let i = 0; i < 30; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    dates.push({
      value: date.toISOString().split('T')[0],
      label: date.toLocaleDateString('es-AR', { 
        weekday: 'short', 
        day: 'numeric', 
        month: 'short' 
      }),
    });
  }
  return dates;
};

// Horarios disponibles (cada 30 min de 8:00 a 20:00)
const generateTimeSlots = () => {
  const times = [];
  for (let hour = 8; hour <= 20; hour++) {
    for (let min = 0; min < 60; min += 30) {
      if (hour === 20 && min > 0) break; // Último horario 20:00
      const time = `${hour.toString().padStart(2, '0')}:${min.toString().padStart(2, '0')}`;
      times.push(time);
    }
  }
  return times;
};

export default function NewAppointmentScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme];

  const [selectedPatient, setSelectedPatient] = useState<string>('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [duration, setDuration] = useState(60);
  const [treatmentType, setTreatmentType] = useState('');
  const [notes, setNotes] = useState('');
  const [showPatientPicker, setShowPatientPicker] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [showTreatmentPicker, setShowTreatmentPicker] = useState(false);

  const selectedPatientData = dummyPatients.find(p => p.id === selectedPatient);
  const availableDates = generateDates();
  const availableTimeSlots = generateTimeSlots();

  const handleSave = () => {
    // Validaciones
    if (!selectedPatient) {
      Alert.alert('Error', 'Debe seleccionar un paciente');
      return;
    }
    if (!date) {
      Alert.alert('Error', 'Debe ingresar una fecha');
      return;
    }
    if (!time) {
      Alert.alert('Error', 'Debe ingresar una hora');
      return;
    }
    if (!treatmentType) {
      Alert.alert('Error', 'Debe seleccionar un tipo de tratamiento');
      return;
    }

    // Simular guardado exitoso
    const selectedDateLabel = availableDates.find(d => d.value === date)?.label || date;
    Alert.alert(
      'Cita agendada',
      `Cita con ${selectedPatientData?.firstName} ${selectedPatientData?.lastName} agendada para el ${selectedDateLabel} a las ${time}`,
      [
        {
          text: 'OK',
          onPress: () => router.back(),
        },
      ]
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.card }]}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="close" size={28} color={colors.text} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Nueva Cita</Text>
        <Pressable onPress={handleSave} style={styles.saveButton}>
          <Text style={[styles.saveButtonText, { color: colors.tint }]}>Guardar</Text>
        </Pressable>
      </View>

      <ScrollView style={styles.content}>
        {/* Paciente */}
        <View style={styles.section}>
          <Text style={[styles.label, { color: colors.text }]}>Paciente *</Text>
          <Pressable
            style={[styles.input, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={() => setShowPatientPicker(!showPatientPicker)}
          >
            <Text style={[styles.inputText, { color: selectedPatient ? colors.text : colors.textSecondary }]}>
              {selectedPatientData 
                ? `${selectedPatientData.firstName} ${selectedPatientData.lastName}`
                : 'Seleccionar paciente'
              }
            </Text>
            <Ionicons name="chevron-down" size={20} color={colors.textSecondary} />
          </Pressable>

          {showPatientPicker && (
            <View style={[styles.pickerContainer, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <ScrollView style={styles.pickerScroll} nestedScrollEnabled>
                {dummyPatients.map((patient) => (
                  <Pressable
                    key={patient.id}
                    style={[
                      styles.pickerItem,
                      selectedPatient === patient.id && { backgroundColor: colors.tint + '20' }
                    ]}
                    onPress={() => {
                      setSelectedPatient(patient.id);
                      setShowPatientPicker(false);
                    }}
                  >
                    <View style={[styles.avatar, { backgroundColor: colors.tint }]}>
                      <Text style={styles.avatarText}>
                        {patient.firstName[0]}{patient.lastName[0]}
                      </Text>
                    </View>
                    <View style={styles.pickerItemInfo}>
                      <Text style={[styles.pickerItemText, { color: colors.text }]}>
                        {patient.firstName} {patient.lastName}
                      </Text>
                      <Text style={[styles.pickerItemSubtext, { color: colors.textSecondary }]}>
                        {patient.phone}
                      </Text>
                    </View>
                    {selectedPatient === patient.id && (
                      <Ionicons name="checkmark" size={20} color={colors.tint} />
                    )}
                  </Pressable>
                ))}
              </ScrollView>
            </View>
          )}
        </View>

        {/* Fecha y Hora */}
        <View style={styles.row}>
          <View style={[styles.section, styles.halfWidth]}>
            <Text style={[styles.label, { color: colors.text }]}>Fecha *</Text>
            
            {/* Accesos rápidos */}
            <View style={styles.quickDatesContainer}>
              <Pressable
                style={[
                  styles.quickDateChip,
                  { 
                    backgroundColor: date === availableDates[0].value ? colors.tint : 'transparent',
                    borderColor: date === availableDates[0].value ? colors.tint : colors.border,
                  }
                ]}
                onPress={() => setDate(availableDates[0].value)}
              >
                <Text style={[
                  styles.quickDateText,
                  { color: date === availableDates[0].value ? '#FFF' : colors.text }
                ]}>
                  Hoy
                </Text>
              </Pressable>
              <Pressable
                style={[
                  styles.quickDateChip,
                  { 
                    backgroundColor: date === availableDates[1].value ? colors.tint : 'transparent',
                    borderColor: date === availableDates[1].value ? colors.tint : colors.border,
                  }
                ]}
                onPress={() => setDate(availableDates[1].value)}
              >
                <Text style={[
                  styles.quickDateText,
                  { color: date === availableDates[1].value ? '#FFF' : colors.text }
                ]}>
                  Mañana
                </Text>
              </Pressable>
            </View>
            
            <Pressable
              style={[styles.input, { backgroundColor: colors.card, borderColor: colors.border, marginTop: 8 }]}
              onPress={() => setShowDatePicker(!showDatePicker)}
            >
              <Text style={[styles.inputText, { color: date ? colors.text : colors.textSecondary }]}>
                {date ? availableDates.find(d => d.value === date)?.label : 'Otra fecha'}
              </Text>
              <Ionicons name="calendar-outline" size={20} color={colors.textSecondary} />
            </Pressable>

            {showDatePicker && (
              <View style={[styles.pickerContainer, { backgroundColor: colors.card, borderColor: colors.border }]}>
                <ScrollView style={styles.pickerScroll} nestedScrollEnabled>
                  {availableDates.map((dateOption) => (
                    <Pressable
                      key={dateOption.value}
                      style={[
                        styles.pickerItemSimple,
                        date === dateOption.value && { backgroundColor: colors.tint + '20' }
                      ]}
                      onPress={() => {
                        setDate(dateOption.value);
                        setShowDatePicker(false);
                      }}
                    >
                      <Text style={[styles.pickerItemText, { color: colors.text }]}>
                        {dateOption.label}
                      </Text>
                      {date === dateOption.value && (
                        <Ionicons name="checkmark" size={20} color={colors.tint} />
                      )}
                    </Pressable>
                  ))}
                </ScrollView>
              </View>
            )}
          </View>

          <View style={[styles.section, styles.halfWidth]}>
            <Text style={[styles.label, { color: colors.text }]}>Hora *</Text>
            <Pressable
              style={[styles.input, { backgroundColor: colors.card, borderColor: colors.border }]}
              onPress={() => setShowTimePicker(!showTimePicker)}
            >
              <Text style={[styles.inputText, { color: time ? colors.text : colors.textSecondary }]}>
                {time || 'Seleccionar hora'}
              </Text>
              <Ionicons name="time-outline" size={20} color={colors.textSecondary} />
            </Pressable>

            {showTimePicker && (
              <View style={[styles.pickerContainer, { backgroundColor: colors.card, borderColor: colors.border }]}>
                <ScrollView style={styles.pickerScroll} nestedScrollEnabled>
                  {availableTimeSlots.map((timeSlot) => (
                    <Pressable
                      key={timeSlot}
                      style={[
                        styles.pickerItemSimple,
                        time === timeSlot && { backgroundColor: colors.tint + '20' }
                      ]}
                      onPress={() => {
                        setTime(timeSlot);
                        setShowTimePicker(false);
                      }}
                    >
                      <Text style={[styles.pickerItemText, { color: colors.text }]}>
                        {timeSlot}
                      </Text>
                      {time === timeSlot && (
                        <Ionicons name="checkmark" size={20} color={colors.tint} />
                      )}
                    </Pressable>
                  ))}
                </ScrollView>
              </View>
            )}
          </View>
        </View>

        {/* Tipo de Tratamiento */}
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

        {/* Duración */}
        <View style={styles.section}>
          <Text style={[styles.label, { color: colors.text }]}>Duración</Text>
          <View style={styles.chipsContainer}>
            {durations.map((dur) => (
              <Pressable
                key={dur}
                style={[
                  styles.durationChip,
                  { 
                    backgroundColor: duration === dur ? colors.tint : 'transparent',
                    borderColor: duration === dur ? colors.tint : colors.border,
                  }
                ]}
                onPress={() => setDuration(dur)}
              >
                <Text style={[
                  styles.durationChipText,
                  { color: duration === dur ? '#FFF' : colors.text }
                ]}>
                  {dur} min
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Notas */}
        <View style={styles.section}>
          <Text style={[styles.label, { color: colors.text }]}>Notas</Text>
          <TextInput
            style={[
              styles.input,
              styles.textArea,
              { backgroundColor: colors.card, borderColor: colors.border, color: colors.text }
            ]}
            placeholder="Información adicional sobre la cita..."
            placeholderTextColor={colors.textSecondary}
            value={notes}
            onChangeText={setNotes}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        {/* Información adicional */}
        <View style={[styles.infoBox, { backgroundColor: colors.info + '20', borderColor: colors.info }]}>
          <Ionicons name="information-circle" size={20} color={colors.info} />
          <Text style={[styles.infoText, { color: colors.text }]}>
            Se enviará un recordatorio automático al paciente 24 horas antes de la cita
          </Text>
        </View>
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
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  halfWidth: {
    flex: 1,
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
  pickerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  pickerItemSimple: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600',
  },
  pickerItemInfo: {
    flex: 1,
  },
  pickerItemText: {
    fontSize: 16,
    fontWeight: '500',
  },
  pickerItemSubtext: {
    fontSize: 14,
    marginTop: 2,
  },
  pickerHorizontal: {
    marginTop: 8,
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  durationChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  durationChipText: {
    fontSize: 14,
    fontWeight: '600',
  },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 20,
    gap: 8,
  },
  infoText: {
    fontSize: 13,
    flex: 1,
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  quickDatesContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
  quickDateChip: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
  },
  quickDateText: {
    fontSize: 14,
    fontWeight: '600',
  },
});
