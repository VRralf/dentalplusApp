import { Colors } from '@/constants/Colors';
import { dummyAppointments } from '@/data/dummy';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function CalendarScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme];
  const [selectedDate, setSelectedDate] = useState('2025-11-16');
  const [view, setView] = useState<'day' | 'week' | 'month'>('day');

  // Generar días del mes actual (noviembre 2025)
  const generateCalendarDays = () => {
    const days = [];
    const today = 16; // Noviembre 16
    for (let i = 1; i <= 30; i++) {
      days.push({
        day: i,
        date: `2025-11-${i.toString().padStart(2, '0')}`,
        dayName: ['D', 'L', 'M', 'X', 'J', 'V', 'S'][(i + 4) % 7], // Aproximado para nov 2025
        isToday: i === today,
      });
    }
    return days;
  };

  const calendarDays = generateCalendarDays();

  // Obtener semana actual del día seleccionado
  const getWeekRange = (date: string) => {
    const day = parseInt(date.split('-')[2]);
    const dayOfWeek = (day + 4) % 7; // Día de la semana (0 = Domingo)
    const weekStart = Math.max(1, day - dayOfWeek);
    const weekEnd = Math.min(30, weekStart + 6);
    return { start: weekStart, end: weekEnd };
  };

  // Filtrar citas según la vista seleccionada
  const getFilteredAppointments = () => {
    if (view === 'day') {
      return dummyAppointments.filter((apt) => apt.date === selectedDate);
    } else if (view === 'week') {
      const { start, end } = getWeekRange(selectedDate);
      return dummyAppointments.filter((apt) => {
        const aptDay = parseInt(apt.date.split('-')[2]);
        return aptDay >= start && aptDay <= end;
      });
    } else {
      // Mes completo
      return dummyAppointments;
    }
  };

  const filteredAppointments = getFilteredAppointments();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return colors.success;
      case 'confirmed':
        return colors.info;
      case 'pending':
        return colors.warning;
      case 'cancelled':
        return colors.error;
      default:
        return colors.textSecondary;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Completada';
      case 'confirmed':
        return 'Confirmada';
      case 'pending':
        return 'Pendiente';
      case 'cancelled':
        return 'Cancelada';
      default:
        return status;
    }
  };

  // Renderizar vista según el tipo seleccionado
  const renderDayView = () => {
    const dayAppointments = dummyAppointments.filter((apt) => apt.date === selectedDate);
    
    return (
      <>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={[styles.miniCalendar, { backgroundColor: colors.card }]}
          contentContainerStyle={styles.miniCalendarContent}
        >
          {calendarDays.slice(14, 23).map((day) => {
            const isSelected = day.date === selectedDate;
            const hasAppointments = dummyAppointments.some((apt) => apt.date === day.date);

            return (
              <Pressable
                key={day.day}
                style={[
                  styles.dayButton,
                  isSelected && { backgroundColor: colors.tint },
                  day.isToday && !isSelected && { borderColor: colors.tint, borderWidth: 2 },
                ]}
                onPress={() => setSelectedDate(day.date)}
              >
                <Text style={[styles.dayName, { color: isSelected ? '#FFF' : colors.textSecondary }]}>
                  {day.dayName}
                </Text>
                <Text style={[styles.dayNumber, { color: isSelected ? '#FFF' : day.isToday ? colors.tint : colors.text }]}>
                  {day.day}
                </Text>
                {hasAppointments && (
                  <View style={[styles.appointmentDot, { backgroundColor: isSelected ? '#FFF' : colors.info }]} />
                )}
              </Pressable>
            );
          })}
        </ScrollView>

        <ScrollView style={styles.appointmentsList}>
          <View style={styles.appointmentsHeader}>
            <Text style={[styles.appointmentsTitle, { color: colors.text }]}>
              Agenda del día
            </Text>
            <Text style={[styles.appointmentsCount, { color: colors.textSecondary }]}>
              {dayAppointments.length} {dayAppointments.length === 1 ? 'cita' : 'citas'}
            </Text>
          </View>

          {dayAppointments.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons name="calendar-outline" size={64} color={colors.textSecondary} />
              <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
                No hay citas programadas
              </Text>
              <Text style={[styles.emptySubtext, { color: colors.textSecondary }]}>
                para este día
              </Text>
            </View>
          ) : (
            dayAppointments.map((apt) => (
              <Pressable 
                key={apt.id} 
                style={[styles.appointmentCard, { backgroundColor: colors.card }]}
                onPress={() => router.push(`/appointments/${apt.id}`)}
              >                <View style={[styles.appointmentTimeBar, { backgroundColor: getStatusColor(apt.status) }]} />
                <View style={styles.appointmentContent}>
                  <View style={styles.appointmentHeader}>
                    <Text style={[styles.appointmentTime, { color: colors.text }]}>{apt.time}</Text>
                    <View style={[styles.statusBadge, { backgroundColor: getStatusColor(apt.status) + '20' }]}>
                      <Text style={[styles.statusText, { color: getStatusColor(apt.status) }]}>
                        {getStatusText(apt.status)}
                      </Text>
                    </View>
                  </View>
                  <Text style={[styles.patientName, { color: colors.text }]}>{apt.patientName}</Text>
                  <View style={styles.appointmentDetails}>
                    <View style={styles.detailItem}>
                      <Ionicons name="medkit-outline" size={16} color={colors.textSecondary} />
                      <Text style={[styles.detailText, { color: colors.textSecondary }]}>{apt.type}</Text>
                    </View>
                    <View style={styles.detailItem}>
                      <Ionicons name="time-outline" size={16} color={colors.textSecondary} />
                      <Text style={[styles.detailText, { color: colors.textSecondary }]}>{apt.duration} min</Text>
                    </View>
                  </View>
                  {apt.notes && (
                    <View style={styles.notesContainer}>
                      <Ionicons name="document-text-outline" size={14} color={colors.textSecondary} />
                      <Text style={[styles.notesText, { color: colors.textSecondary }]} numberOfLines={2}>
                        {apt.notes}
                      </Text>
                    </View>
                  )}
                </View>
                <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} style={styles.chevron} />
              </Pressable>
            ))
          )}
        </ScrollView>
      </>
    );
  };

  const renderWeekView = () => {
    const { start, end } = getWeekRange(selectedDate);
    const weekDays = calendarDays.slice(start - 1, end);
    const weekAppointments = dummyAppointments.filter((apt) => {
      const aptDay = parseInt(apt.date.split('-')[2]);
      return aptDay >= start && aptDay <= end;
    });

    return (
      <ScrollView style={styles.appointmentsList}>
        <View style={styles.appointmentsHeader}>
          <Text style={[styles.appointmentsTitle, { color: colors.text }]}>
            Semana del {start} al {end} de Nov
          </Text>
          <Text style={[styles.appointmentsCount, { color: colors.textSecondary }]}>
            {weekAppointments.length} {weekAppointments.length === 1 ? 'cita' : 'citas'}
          </Text>
        </View>

        {weekDays.map((day) => {
          const dayAppts = dummyAppointments.filter((apt) => apt.date === day.date);
          
          return (
            <View key={day.day} style={[styles.weekDaySection, { borderBottomColor: colors.border }]}>
              <View style={styles.weekDayHeader}>
                <Text style={[styles.weekDayName, { color: day.isToday ? colors.tint : colors.text }]}>
                  {['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'][(day.day + 4) % 7]}
                </Text>
                <Text style={[styles.weekDayNumber, { color: day.isToday ? colors.tint : colors.textSecondary }]}>
                  {day.day}
                </Text>
              </View>
              
              {dayAppts.length === 0 ? (
                <Text style={[styles.noCitasText, { color: colors.textSecondary }]}>Sin citas</Text>
              ) : (
                dayAppts.map((apt) => (
                  <Pressable
                    key={apt.id}
                    style={[styles.weekAppointmentCard, { backgroundColor: colors.card }]}
                    onPress={() => router.push(`/appointments/${apt.id}`)}
                  >
                    <View style={[styles.appointmentTimeBar, { backgroundColor: getStatusColor(apt.status) }]} />
                    <View style={styles.weekAppointmentContent}>
                      <Text style={[styles.appointmentTime, { color: colors.text }]}>{apt.time}</Text>
                      <Text style={[styles.patientName, { color: colors.text }]} numberOfLines={1}>
                        {apt.patientName}
                      </Text>
                      <Text style={[styles.detailText, { color: colors.textSecondary }]} numberOfLines={1}>
                        {apt.type}
                      </Text>
                    </View>
                  </Pressable>
                ))
              )}
            </View>
          );
        })}
      </ScrollView>
    );
  };

  const renderMonthView = () => {
    const monthAppointments = dummyAppointments;
    
    return (
      <ScrollView style={styles.appointmentsList}>
        <View style={styles.appointmentsHeader}>
          <Text style={[styles.appointmentsTitle, { color: colors.text }]}>
            Noviembre 2025
          </Text>
          <Text style={[styles.appointmentsCount, { color: colors.textSecondary }]}>
            {monthAppointments.length} citas totales
          </Text>
        </View>

        {/* Grid de calendario */}
        <View style={styles.monthGrid}>
          {['D', 'L', 'M', 'X', 'J', 'V', 'S'].map((day) => (
            <View key={day} style={styles.monthGridHeader}>
              <Text style={[styles.monthGridHeaderText, { color: colors.textSecondary }]}>{day}</Text>
            </View>
          ))}
          
          {calendarDays.map((day) => {
            const dayAppts = dummyAppointments.filter((apt) => apt.date === day.date);
            
            return (
              <Pressable
                key={day.date}
                style={[
                  styles.monthGridCell,
                  { borderColor: colors.border },
                  day.isToday && { borderColor: colors.tint, borderWidth: 2 },
                ]}
                onPress={() => {
                  setSelectedDate(day.date);
                  setView('day');
                }}
              >
                <Text style={[styles.monthGridCellNumber, { color: day.isToday ? colors.tint : colors.text }]}>
                  {day.day}
                </Text>
                {dayAppts.length > 0 && (
                  <View style={styles.monthGridCellDots}>
                    {dayAppts.slice(0, 3).map((apt, idx) => (
                      <View
                        key={`${day.date}-${idx}`}
                        style={[styles.monthGridDot, { backgroundColor: getStatusColor(apt.status) }]}
                      />
                    ))}
                  </View>
                )}
              </Pressable>
            );
          })}
        </View>

        {/* Lista de próximas citas */}
        <View style={styles.upcomingSection}>
          <Text style={[styles.upcomingTitle, { color: colors.text }]}>Próximas citas</Text>
          {monthAppointments.slice(0, 5).map((apt) => (
            <Pressable
              key={apt.id}
              style={[styles.upcomingCard, { backgroundColor: colors.card }]}
              onPress={() => router.push(`/appointments/${apt.id}`)}
            >
              <View style={[styles.upcomingDateBadge, { backgroundColor: colors.tint + '20' }]}>
                <Text style={[styles.upcomingDay, { color: colors.tint }]}>
                  {parseInt(apt.date.split('-')[2])}
                </Text>
                <Text style={[styles.upcomingMonth, { color: colors.tint }]}>Nov</Text>
              </View>
              <View style={styles.upcomingInfo}>
                <Text style={[styles.upcomingTime, { color: colors.text }]}>{apt.time}</Text>
                <Text style={[styles.upcomingPatient, { color: colors.text }]}>{apt.patientName}</Text>
                <Text style={[styles.upcomingType, { color: colors.textSecondary }]}>{apt.type}</Text>
              </View>
              <View style={[styles.statusBadge, { backgroundColor: getStatusColor(apt.status) + '20' }]}>
                <Text style={[styles.statusText, { color: getStatusColor(apt.status) }]}>
                  {getStatusText(apt.status)}
                </Text>
              </View>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header con selector de vista */}
      <View style={[styles.header, { backgroundColor: colors.card }]}>
        <Text style={[styles.monthYear, { color: colors.text }]}>
          Noviembre 2025
        </Text>
        <View style={styles.viewSelector}>
          <Pressable
            style={[
              styles.viewButton,
              view === 'day' && { backgroundColor: colors.tint },
            ]}
            onPress={() => setView('day')}
          >
            <Text
              style={[
                styles.viewButtonText,
                { color: view === 'day' ? '#FFF' : colors.textSecondary },
              ]}
            >
              Día
            </Text>
          </Pressable>
          <Pressable
            style={[
              styles.viewButton,
              view === 'week' && { backgroundColor: colors.tint },
            ]}
            onPress={() => setView('week')}
          >
            <Text
              style={[
                styles.viewButtonText,
                { color: view === 'week' ? '#FFF' : colors.textSecondary },
              ]}
            >
              Semana
            </Text>
          </Pressable>
          <Pressable
            style={[
              styles.viewButton,
              view === 'month' && { backgroundColor: colors.tint },
            ]}
            onPress={() => setView('month')}
          >
            <Text
              style={[
                styles.viewButtonText,
                { color: view === 'month' ? '#FFF' : colors.textSecondary },
              ]}
            >
              Mes
            </Text>
          </Pressable>
        </View>
      </View>

      {/* Renderizar vista correspondiente */}
      {view === 'day' && renderDayView()}
      {view === 'week' && renderWeekView()}
      {view === 'month' && renderMonthView()}

      {/* Botón flotante para nueva cita */}
      <Pressable 
        style={[styles.fab, { backgroundColor: colors.tint }]}
        onPress={() => router.push('/appointments/new')}
      >
        <Ionicons name="add" size={28} color="#FFF" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 16,
    paddingTop: 8,
    gap: 12,
  },
  monthYear: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  viewSelector: {
    flexDirection: 'row',
    gap: 8,
  },
  viewButton: {
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 16,
  },
  viewButtonText: {
    fontSize: 14,
    fontWeight: '500',
  },
  miniCalendar: {
    maxHeight: 80,
  },
  miniCalendarContent: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
  },
  dayButton: {
    width: 56,
    height: 70,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  dayName: {
    fontSize: 12,
    fontWeight: '500',
  },
  dayNumber: {
    fontSize: 18,
    fontWeight: '600',
  },
  appointmentDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
  },
  appointmentsList: {
    flex: 1,
    padding: 16,
  },
  appointmentsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  appointmentsTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  appointmentsCount: {
    fontSize: 14,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '500',
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    marginTop: 4,
  },
  appointmentCard: {
    flexDirection: 'row',
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  appointmentTimeBar: {
    width: 4,
  },
  appointmentContent: {
    flex: 1,
    padding: 16,
    gap: 8,
  },
  appointmentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  appointmentTime: {
    fontSize: 16,
    fontWeight: '600',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  patientName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  appointmentDetails: {
    flexDirection: 'row',
    gap: 16,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  detailText: {
    fontSize: 14,
  },
  notesContainer: {
    flexDirection: 'row',
    gap: 6,
    alignItems: 'flex-start',
    paddingTop: 4,
  },
  notesText: {
    fontSize: 13,
    flex: 1,
  },
  chevron: {
    alignSelf: 'center',
    marginRight: 8,
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  // Estilos para vista SEMANA
  weekDaySection: {
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
  },
  weekDayHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  weekDayName: {
    fontSize: 16,
    fontWeight: '600',
  },
  weekDayNumber: {
    fontSize: 14,
    fontWeight: '500',
  },
  noCitasText: {
    fontSize: 14,
    fontStyle: 'italic',
    paddingVertical: 8,
  },
  weekAppointmentCard: {
    flexDirection: 'row',
    borderRadius: 8,
    marginBottom: 8,
    overflow: 'hidden',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 1,
  },
  weekAppointmentContent: {
    flex: 1,
    padding: 12,
    gap: 4,
  },
  // Estilos para vista MES
  monthGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 24,
  },
  monthGridHeader: {
    width: '14.28%',
    alignItems: 'center',
    paddingVertical: 8,
  },
  monthGridHeaderText: {
    fontSize: 12,
    fontWeight: '600',
  },
  monthGridCell: {
    width: '14.28%',
    aspectRatio: 1,
    borderWidth: 1,
    padding: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  monthGridCellNumber: {
    fontSize: 14,
    fontWeight: '500',
  },
  monthGridCellDots: {
    flexDirection: 'row',
    gap: 2,
    marginTop: 4,
  },
  monthGridDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
  },
  upcomingSection: {
    marginTop: 8,
  },
  upcomingTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  upcomingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    marginBottom: 8,
    gap: 12,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 1,
  },
  upcomingDateBadge: {
    width: 48,
    height: 48,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  upcomingDay: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  upcomingMonth: {
    fontSize: 10,
    fontWeight: '600',
  },
  upcomingInfo: {
    flex: 1,
    gap: 2,
  },
  upcomingTime: {
    fontSize: 12,
    fontWeight: '500',
  },
  upcomingPatient: {
    fontSize: 14,
    fontWeight: '600',
  },
  upcomingType: {
    fontSize: 12,
  },
});
