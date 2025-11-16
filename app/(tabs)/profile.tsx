import { Colors } from '@/constants/Colors';
import { dummyDentist } from '@/data/dummy';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function ProfileScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme];

  const menuItems = [
    { icon: 'person-outline', label: 'Editar Perfil', action: () => {} },
    { icon: 'notifications-outline', label: 'Notificaciones', action: () => {} },
    { icon: 'time-outline', label: 'Horario de Atención', action: () => {} },
    { icon: 'document-text-outline', label: 'Reportes', action: () => {} },
    { icon: 'settings-outline', label: 'Configuración', action: () => {} },
    { icon: 'help-circle-outline', label: 'Ayuda', action: () => {} },
    { icon: 'log-out-outline', label: 'Cerrar Sesión', action: () => router.replace('/(auth)/welcome'), danger: true },
  ];

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.profileHeader}>
        <View style={[styles.avatarLarge, { backgroundColor: colors.tint }]}>
          <Text style={styles.avatarTextLarge}>
            {dummyDentist.firstName[0]}{dummyDentist.lastName[0]}
          </Text>
        </View>
        <Text style={[styles.name, { color: colors.text }]}>
          Dr. {dummyDentist.firstName} {dummyDentist.lastName}
        </Text>
        <Text style={[styles.specialty, { color: colors.textSecondary }]}>
          {dummyDentist.specialty}
        </Text>
        <Text style={[styles.info, { color: colors.textSecondary }]}>
          {dummyDentist.clinicName}
        </Text>
      </View>

      <View style={styles.menu}>
        {menuItems.map((item, index) => (
          <Pressable
            key={index}
            style={[styles.menuItem, { backgroundColor: colors.card }]}
            onPress={item.action}
          >
            <Ionicons
              name={item.icon as any}
              size={24}
              color={item.danger ? colors.error : colors.icon}
            />
            <Text style={[
              styles.menuLabel,
              { color: item.danger ? colors.error : colors.text }
            ]}>
              {item.label}
            </Text>
            <Ionicons
              name="chevron-forward"
              size={20}
              color={colors.textSecondary}
            />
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
  profileHeader: {
    alignItems: 'center',
    padding: 20,
    paddingTop: 10,
  },
  avatarLarge: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  avatarTextLarge: {
    color: '#FFF',
    fontSize: 36,
    fontWeight: '600',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  specialty: {
    fontSize: 16,
    marginBottom: 4,
  },
  info: {
    fontSize: 14,
  },
  menu: {
    padding: 16,
    gap: 12,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    gap: 12,
  },
  menuLabel: {
    flex: 1,
    fontSize: 16,
  },
});
