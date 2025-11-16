import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

const genderOptions = [
  { value: 'male', label: 'Masculino', icon: 'male' },
  { value: 'female', label: 'Femenino', icon: 'female' },
  { value: 'other', label: 'Otro', icon: 'person' },
];

const commonAllergies = [
  'Penicilina',
  'Látex',
  'Anestesia local',
  'Ibuprofeno',
  'Aspirina',
  'Ninguna',
];

const commonConditions = [
  'Diabetes',
  'Hipertensión',
  'Enfermedades cardíacas',
  'Asma',
  'Epilepsia',
  'Embarazo',
  'Ninguna',
];

const referralSources = [
  'Recomendación',
  'Redes sociales',
  'Búsqueda en internet',
  'Cartel en la calle',
  'Otro',
];

// Generar años para fecha de nacimiento (últimos 100 años)
const generateYears = () => {
  const currentYear = 2025;
  const years = [];
  for (let i = 0; i < 100; i++) {
    years.push(currentYear - i);
  }
  return years;
};

const months = [
  { value: 1, label: 'Enero' },
  { value: 2, label: 'Febrero' },
  { value: 3, label: 'Marzo' },
  { value: 4, label: 'Abril' },
  { value: 5, label: 'Mayo' },
  { value: 6, label: 'Junio' },
  { value: 7, label: 'Julio' },
  { value: 8, label: 'Agosto' },
  { value: 9, label: 'Septiembre' },
  { value: 10, label: 'Octubre' },
  { value: 11, label: 'Noviembre' },
  { value: 12, label: 'Diciembre' },
];

const generateDays = (month: number, year: number) => {
  const daysInMonth = new Date(year, month, 0).getDate();
  return Array.from({ length: daysInMonth }, (_, i) => i + 1);
};

export default function NewPatientScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme];

  // Datos personales
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [birthDay, setBirthDay] = useState<number | null>(null);
  const [birthMonth, setBirthMonth] = useState<number | null>(null);
  const [birthYear, setBirthYear] = useState<number | null>(null);
  const [gender, setGender] = useState('');
  const [dni, setDni] = useState('');

  // Contacto
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');

  // Contacto de emergencia
  const [emergencyName, setEmergencyName] = useState('');
  const [emergencyPhone, setEmergencyPhone] = useState('');

  // Información médica (arrays para selección múltiple)
  const [selectedAllergies, setSelectedAllergies] = useState<string[]>([]);
  const [selectedConditions, setSelectedConditions] = useState<string[]>([]);
  const [medications, setMedications] = useState('');

  // Otros
  const [previousDentist, setPreviousDentist] = useState('');
  const [referralSource, setReferralSource] = useState('');

  // Estados de UI
  const [showDayPicker, setShowDayPicker] = useState(false);
  const [showMonthPicker, setShowMonthPicker] = useState(false);
  const [showYearPicker, setShowYearPicker] = useState(false);
  const [showReferralPicker, setShowReferralPicker] = useState(false);

  const years = generateYears();
  const days = birthMonth && birthYear ? generateDays(birthMonth, birthYear) : Array.from({ length: 31 }, (_, i) => i + 1);

  const toggleAllergy = (allergy: string) => {
    if (allergy === 'Ninguna') {
      setSelectedAllergies(['Ninguna']);
    } else {
      setSelectedAllergies(prev => {
        const filtered = prev.filter(a => a !== 'Ninguna');
        if (filtered.includes(allergy)) {
          return filtered.filter(a => a !== allergy);
        }
        return [...filtered, allergy];
      });
    }
  };

  const toggleCondition = (condition: string) => {
    if (condition === 'Ninguna') {
      setSelectedConditions(['Ninguna']);
    } else {
      setSelectedConditions(prev => {
        const filtered = prev.filter(c => c !== 'Ninguna');
        if (filtered.includes(condition)) {
          return filtered.filter(c => c !== condition);
        }
        return [...filtered, condition];
      });
    }
  };

  const handleSave = () => {
    // Validaciones básicas
    if (!firstName.trim()) {
      Alert.alert('Error', 'El nombre es obligatorio');
      return;
    }
    if (!lastName.trim()) {
      Alert.alert('Error', 'El apellido es obligatorio');
      return;
    }
    if (!phone.trim()) {
      Alert.alert('Error', 'El teléfono es obligatorio');
      return;
    }

    // Simular guardado exitoso
    Alert.alert(
      'Paciente registrado',
      `${firstName} ${lastName} ha sido registrado exitosamente`,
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
        <Text style={[styles.headerTitle, { color: colors.text }]}>Nuevo Paciente</Text>
        <Pressable onPress={handleSave} style={styles.saveButton}>
          <Text style={[styles.saveButtonText, { color: colors.tint }]}>Guardar</Text>
        </Pressable>
      </View>

      <ScrollView style={styles.content}>
        {/* Datos Personales */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Datos Personales</Text>

        <View style={styles.section}>
          <Text style={[styles.label, { color: colors.text }]}>Nombre *</Text>
          <TextInput
            style={[styles.input, { backgroundColor: colors.card, borderColor: colors.border, color: colors.text }]}
            placeholder="Nombre"
            placeholderTextColor={colors.textSecondary}
            value={firstName}
            onChangeText={setFirstName}
          />
        </View>

        <View style={styles.section}>
          <Text style={[styles.label, { color: colors.text }]}>Apellido *</Text>
          <TextInput
            style={[styles.input, { backgroundColor: colors.card, borderColor: colors.border, color: colors.text }]}
            placeholder="Apellido"
            placeholderTextColor={colors.textSecondary}
            value={lastName}
            onChangeText={setLastName}
          />
        </View>

        <View style={styles.section}>
          <Text style={[styles.label, { color: colors.text }]}>Fecha de nacimiento</Text>
          <View style={styles.dateRow}>
            {/* Día */}
            <View style={styles.dateField}>
              <Pressable
                style={[styles.input, { backgroundColor: colors.card, borderColor: colors.border }]}
                onPress={() => setShowDayPicker(!showDayPicker)}
              >
                <Text style={[styles.inputText, { color: birthDay ? colors.text : colors.textSecondary }]}>
                  {birthDay || 'Día'}
                </Text>
                <Ionicons name="chevron-down" size={18} color={colors.textSecondary} />
              </Pressable>

              {showDayPicker && (
                <View style={[styles.pickerContainer, { backgroundColor: colors.card, borderColor: colors.border }]}>
                  <ScrollView style={styles.pickerScroll} nestedScrollEnabled>
                    {days.map((day) => (
                      <Pressable
                        key={day}
                        style={[
                          styles.pickerItemSimple,
                          birthDay === day && { backgroundColor: colors.tint + '20' }
                        ]}
                        onPress={() => {
                          setBirthDay(day);
                          setShowDayPicker(false);
                        }}
                      >
                        <Text style={[styles.pickerItemText, { color: colors.text }]}>{day}</Text>
                        {birthDay === day && <Ionicons name="checkmark" size={20} color={colors.tint} />}
                      </Pressable>
                    ))}
                  </ScrollView>
                </View>
              )}
            </View>

            {/* Mes */}
            <View style={styles.dateField}>
              <Pressable
                style={[styles.input, { backgroundColor: colors.card, borderColor: colors.border }]}
                onPress={() => setShowMonthPicker(!showMonthPicker)}
              >
                <Text style={[styles.inputText, { color: birthMonth ? colors.text : colors.textSecondary }]}>
                  {birthMonth ? months.find(m => m.value === birthMonth)?.label : 'Mes'}
                </Text>
                <Ionicons name="chevron-down" size={18} color={colors.textSecondary} />
              </Pressable>

              {showMonthPicker && (
                <View style={[styles.pickerContainer, { backgroundColor: colors.card, borderColor: colors.border }]}>
                  <ScrollView style={styles.pickerScroll} nestedScrollEnabled>
                    {months.map((month) => (
                      <Pressable
                        key={month.value}
                        style={[
                          styles.pickerItemSimple,
                          birthMonth === month.value && { backgroundColor: colors.tint + '20' }
                        ]}
                        onPress={() => {
                          setBirthMonth(month.value);
                          setShowMonthPicker(false);
                        }}
                      >
                        <Text style={[styles.pickerItemText, { color: colors.text }]}>{month.label}</Text>
                        {birthMonth === month.value && <Ionicons name="checkmark" size={20} color={colors.tint} />}
                      </Pressable>
                    ))}
                  </ScrollView>
                </View>
              )}
            </View>

            {/* Año */}
            <View style={styles.dateField}>
              <Pressable
                style={[styles.input, { backgroundColor: colors.card, borderColor: colors.border }]}
                onPress={() => setShowYearPicker(!showYearPicker)}
              >
                <Text style={[styles.inputText, { color: birthYear ? colors.text : colors.textSecondary }]}>
                  {birthYear || 'Año'}
                </Text>
                <Ionicons name="chevron-down" size={18} color={colors.textSecondary} />
              </Pressable>

              {showYearPicker && (
                <View style={[styles.pickerContainer, { backgroundColor: colors.card, borderColor: colors.border }]}>
                  <ScrollView style={styles.pickerScroll} nestedScrollEnabled>
                    {years.map((year) => (
                      <Pressable
                        key={year}
                        style={[
                          styles.pickerItemSimple,
                          birthYear === year && { backgroundColor: colors.tint + '20' }
                        ]}
                        onPress={() => {
                          setBirthYear(year);
                          setShowYearPicker(false);
                        }}
                      >
                        <Text style={[styles.pickerItemText, { color: colors.text }]}>{year}</Text>
                        {birthYear === year && <Ionicons name="checkmark" size={20} color={colors.tint} />}
                      </Pressable>
                    ))}
                  </ScrollView>
                </View>
              )}
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.label, { color: colors.text }]}>Género</Text>
          <View style={styles.genderButtons}>
            {genderOptions.map((option) => (
              <Pressable
                key={option.value}
                style={[
                  styles.genderButton,
                  { 
                    backgroundColor: gender === option.value ? colors.tint : colors.card,
                    borderColor: gender === option.value ? colors.tint : colors.border,
                  }
                ]}
                onPress={() => setGender(option.value)}
              >
                <Ionicons 
                  name={option.icon as any} 
                  size={24} 
                  color={gender === option.value ? '#FFF' : colors.text} 
                />
                <Text style={[
                  styles.genderButtonText,
                  { color: gender === option.value ? '#FFF' : colors.text }
                ]}>
                  {option.label}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.label, { color: colors.text }]}>DNI/Identificación</Text>
          <TextInput
            style={[styles.input, { backgroundColor: colors.card, borderColor: colors.border, color: colors.text }]}
            placeholder="Número de documento"
            placeholderTextColor={colors.textSecondary}
            value={dni}
            onChangeText={setDni}
            keyboardType="numeric"
          />
        </View>

        {/* Contacto */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Contacto</Text>

        <View style={styles.section}>
          <Text style={[styles.label, { color: colors.text }]}>Teléfono *</Text>
          <TextInput
            style={[styles.input, { backgroundColor: colors.card, borderColor: colors.border, color: colors.text }]}
            placeholder="+54 11 1234-5678"
            placeholderTextColor={colors.textSecondary}
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />
        </View>

        <View style={styles.section}>
          <Text style={[styles.label, { color: colors.text }]}>Email</Text>
          <TextInput
            style={[styles.input, { backgroundColor: colors.card, borderColor: colors.border, color: colors.text }]}
            placeholder="ejemplo@email.com"
            placeholderTextColor={colors.textSecondary}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        <View style={styles.section}>
          <Text style={[styles.label, { color: colors.text }]}>Dirección</Text>
          <TextInput
            style={[styles.input, { backgroundColor: colors.card, borderColor: colors.border, color: colors.text }]}
            placeholder="Calle, número, ciudad"
            placeholderTextColor={colors.textSecondary}
            value={address}
            onChangeText={setAddress}
          />
        </View>

        {/* Contacto de Emergencia */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Contacto de Emergencia</Text>

        <View style={styles.section}>
          <Text style={[styles.label, { color: colors.text }]}>Nombre</Text>
          <TextInput
            style={[styles.input, { backgroundColor: colors.card, borderColor: colors.border, color: colors.text }]}
            placeholder="Nombre del contacto"
            placeholderTextColor={colors.textSecondary}
            value={emergencyName}
            onChangeText={setEmergencyName}
          />
        </View>

        <View style={styles.section}>
          <Text style={[styles.label, { color: colors.text }]}>Teléfono</Text>
          <TextInput
            style={[styles.input, { backgroundColor: colors.card, borderColor: colors.border, color: colors.text }]}
            placeholder="+54 11 1234-5678"
            placeholderTextColor={colors.textSecondary}
            value={emergencyPhone}
            onChangeText={setEmergencyPhone}
            keyboardType="phone-pad"
          />
        </View>

        {/* Información Médica */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Información Médica</Text>

        <View style={styles.section}>
          <Text style={[styles.label, { color: colors.text }]}>Alergias</Text>
          <View style={styles.chipsContainer}>
            {commonAllergies.map((allergy) => (
              <Pressable
                key={allergy}
                style={[
                  styles.chip,
                  { 
                    backgroundColor: selectedAllergies.includes(allergy) ? colors.error : colors.card,
                    borderColor: selectedAllergies.includes(allergy) ? colors.error : colors.border,
                  }
                ]}
                onPress={() => toggleAllergy(allergy)}
              >
                <Text style={[
                  styles.chipText,
                  { color: selectedAllergies.includes(allergy) ? '#FFF' : colors.text }
                ]}>
                  {allergy}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.label, { color: colors.text }]}>Enfermedades crónicas</Text>
          <View style={styles.chipsContainer}>
            {commonConditions.map((condition) => (
              <Pressable
                key={condition}
                style={[
                  styles.chip,
                  { 
                    backgroundColor: selectedConditions.includes(condition) ? colors.warning : colors.card,
                    borderColor: selectedConditions.includes(condition) ? colors.warning : colors.border,
                  }
                ]}
                onPress={() => toggleCondition(condition)}
              >
                <Text style={[
                  styles.chipText,
                  { color: selectedConditions.includes(condition) ? '#FFF' : colors.text }
                ]}>
                  {condition}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.label, { color: colors.text }]}>Medicación actual</Text>
          <TextInput
            style={[
              styles.input,
              styles.textArea,
              { backgroundColor: colors.card, borderColor: colors.border, color: colors.text }
            ]}
            placeholder="Medicamentos que toma regularmente"
            placeholderTextColor={colors.textSecondary}
            value={medications}
            onChangeText={setMedications}
            multiline
            numberOfLines={3}
            textAlignVertical="top"
          />
        </View>

        {/* Información Adicional */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Información Adicional</Text>

        <View style={styles.section}>
          <Text style={[styles.label, { color: colors.text }]}>Odontólogo anterior</Text>
          <TextInput
            style={[styles.input, { backgroundColor: colors.card, borderColor: colors.border, color: colors.text }]}
            placeholder="Nombre del odontólogo"
            placeholderTextColor={colors.textSecondary}
            value={previousDentist}
            onChangeText={setPreviousDentist}
          />
        </View>

        <View style={styles.section}>
          <Text style={[styles.label, { color: colors.text }]}>¿Cómo nos conoció?</Text>
          <View style={styles.chipsContainer}>
            {referralSources.map((source) => (
              <Pressable
                key={source}
                style={[
                  styles.chip,
                  { 
                    backgroundColor: referralSource === source ? colors.tint : colors.card,
                    borderColor: referralSource === source ? colors.tint : colors.border,
                  }
                ]}
                onPress={() => setReferralSource(source)}
              >
                <Text style={[
                  styles.chipText,
                  { color: referralSource === source ? '#FFF' : colors.text }
                ]}>
                  {source}
                </Text>
              </Pressable>
            ))}
          </View>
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 20,
    marginBottom: 16,
  },
  section: {
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  flex1: {
    flex: 1,
  },
  flex2: {
    flex: 2,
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
    height: 80,
    paddingTop: 14,
  },
  dateRow: {
    flexDirection: 'row',
    gap: 8,
  },
  dateField: {
    flex: 1,
    position: 'relative',
  },
  genderButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  genderButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
  },
  genderButtonText: {
    fontSize: 14,
    fontWeight: '600',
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
  },
  chipText: {
    fontSize: 14,
    fontWeight: '500',
  },
  pickerContainer: {
    position: 'absolute',
    top: 60,
    left: 0,
    right: 0,
    borderWidth: 1,
    borderRadius: 12,
    maxHeight: 200,
    overflow: 'hidden',
    zIndex: 1000,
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
  spacer: {
    height: 40,
  },
});
