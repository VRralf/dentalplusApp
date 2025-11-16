import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

export default function RegisterScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme];

  const handleRegister = () => {
    // Redirigir a selección de usuario después del registro
    router.push('/(auth)/select-user');
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}
    >
      <Text style={[styles.title, { color: colors.text }]}>
        Registrar Clínica
      </Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
        Crea la cuenta de tu clínica dental
      </Text>

      <View style={styles.form}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Datos de la Clínica
        </Text>

        <TextInput
          style={[styles.input, { 
            backgroundColor: colors.backgroundSecondary,
            color: colors.text,
            borderColor: colors.border,
          }]}
          placeholder="Nombre de la clínica"
          placeholderTextColor={colors.textSecondary}
        />

        <TextInput
          style={[styles.input, { 
            backgroundColor: colors.backgroundSecondary,
            color: colors.text,
            borderColor: colors.border,
          }]}
          placeholder="CUIT de la clínica"
          placeholderTextColor={colors.textSecondary}
          keyboardType="numeric"
        />

        <TextInput
          style={[styles.input, { 
            backgroundColor: colors.backgroundSecondary,
            color: colors.text,
            borderColor: colors.border,
          }]}
          placeholder="Dirección"
          placeholderTextColor={colors.textSecondary}
        />

        <TextInput
          style={[styles.input, { 
            backgroundColor: colors.backgroundSecondary,
            color: colors.text,
            borderColor: colors.border,
          }]}
          placeholder="Teléfono de la clínica"
          placeholderTextColor={colors.textSecondary}
          keyboardType="phone-pad"
        />

        <TextInput
          style={[styles.input, { 
            backgroundColor: colors.backgroundSecondary,
            color: colors.text,
            borderColor: colors.border,
          }]}
          placeholder="Email de la clínica"
          placeholderTextColor={colors.textSecondary}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={[styles.sectionTitle, { color: colors.text, marginTop: 20 }]}>
          Administrador / Odontólogo Principal
        </Text>

        <TextInput
          style={[styles.input, { 
            backgroundColor: colors.backgroundSecondary,
            color: colors.text,
            borderColor: colors.border,
          }]}
          placeholder="Nombre completo"
          placeholderTextColor={colors.textSecondary}
        />

        <TextInput
          style={[styles.input, { 
            backgroundColor: colors.backgroundSecondary,
            color: colors.text,
            borderColor: colors.border,
          }]}
          placeholder="Email personal"
          placeholderTextColor={colors.textSecondary}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <TextInput
          style={[styles.input, { 
            backgroundColor: colors.backgroundSecondary,
            color: colors.text,
            borderColor: colors.border,
          }]}
          placeholder="Matrícula profesional"
          placeholderTextColor={colors.textSecondary}
        />

        <TextInput
          style={[styles.input, { 
            backgroundColor: colors.backgroundSecondary,
            color: colors.text,
            borderColor: colors.border,
          }]}
          placeholder="Contraseña"
          placeholderTextColor={colors.textSecondary}
          secureTextEntry
        />

        <TextInput
          style={[styles.input, { 
            backgroundColor: colors.backgroundSecondary,
            color: colors.text,
            borderColor: colors.border,
          }]}
          placeholder="Confirmar contraseña"
          placeholderTextColor={colors.textSecondary}
          secureTextEntry
        />

        <Pressable
          style={[styles.button, { backgroundColor: colors.tint }]}
          onPress={handleRegister}
        >
          <Text style={styles.buttonText}>Registrarse</Text>
        </Pressable>

        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: colors.textSecondary }]}>
            ¿Ya tienes cuenta?{' '}
          </Text>
          <Pressable onPress={() => router.push('/(auth)/login')}>
            <Text style={[styles.link, { color: colors.tint }]}>
              Inicia sesión
            </Text>
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 30,
  },
  form: {
    gap: 15,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: 8,
    marginBottom: 4,
  },
  input: {
    padding: 16,
    borderRadius: 12,
    fontSize: 16,
    borderWidth: 1,
  },
  button: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  footerText: {
    fontSize: 14,
  },
  link: {
    fontSize: 14,
    fontWeight: '600',
  },
});
