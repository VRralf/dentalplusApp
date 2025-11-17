import { Colors } from '@/constants/Colors';
import { dummyPatients } from '@/data/dummy';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

type ToothStatus = 'healthy' | 'cavity' | 'filled' | 'root_canal' | 'crown' | 'missing' | 'to_extract';
type ToothSurface = 'occlusal' | 'mesial' | 'distal' | 'buccal' | 'lingual';

interface ToothData {
  number: number;
  status: ToothStatus;
  surfaces?: Partial<Record<ToothSurface, boolean>>;
  notes?: string;
}

export default function OdontogramScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme];

  const patient = dummyPatients.find(p => p.id === id);

  // FDI notation: Quadrant 1 (18-11), Quadrant 2 (21-28), Quadrant 3 (38-31), Quadrant 4 (41-48)
  const fdiNumbers = [
    18, 17, 16, 15, 14, 13, 12, 11, // Cuadrante 1: Superior derecho
    21, 22, 23, 24, 25, 26, 27, 28, // Cuadrante 2: Superior izquierdo
    38, 37, 36, 35, 34, 33, 32, 31, // Cuadrante 3: Inferior izquierdo
    41, 42, 43, 44, 45, 46, 47, 48  // Cuadrante 4: Inferior derecho
  ];

  // Estado inicial de los dientes (todos sanos) con notación FDI
  const [teeth, setTeeth] = useState<Record<number, ToothData>>(
    fdiNumbers.reduce((acc, num) => ({
      ...acc,
      [num]: {
        number: num,
        status: 'healthy' as ToothStatus,
      }
    }), {})
  );

  const [selectedTooth, setSelectedTooth] = useState<number | null>(null);

  if (!patient) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Text style={[styles.errorText, { color: colors.text }]}>Paciente no encontrado</Text>
      </View>
    );
  }

  const getStatusColor = (status: ToothStatus): string => {
    switch (status) {
      case 'healthy': return '#10B981'; // Verde
      case 'cavity': return '#EF4444'; // Rojo
      case 'filled': return '#3B82F6'; // Azul
      case 'root_canal': return '#8B5CF6'; // Púrpura
      case 'crown': return '#F59E0B'; // Amarillo
      case 'missing': return '#6B7280'; // Gris
      case 'to_extract': return '#DC2626'; // Rojo oscuro
      default: return '#10B981';
    }
  };

  const getStatusLabel = (status: ToothStatus): string => {
    switch (status) {
      case 'healthy': return 'Sano';
      case 'cavity': return 'Caries';
      case 'filled': return 'Obturado';
      case 'root_canal': return 'Endodoncia';
      case 'crown': return 'Corona';
      case 'missing': return 'Ausente';
      case 'to_extract': return 'A extraer';
      default: return 'Sano';
    }
  };

  const getStatusIcon = (status: ToothStatus): string => {
    switch (status) {
      case 'healthy': return 'checkmark-circle';
      case 'cavity': return 'warning';
      case 'filled': return 'construct';
      case 'root_canal': return 'medkit';
      case 'crown': return 'trophy';
      case 'missing': return 'close-circle';
      case 'to_extract': return 'trash';
      default: return 'checkmark-circle';
    }
  };

  const updateToothStatus = (toothNumber: number, status: ToothStatus) => {
    setTeeth({
      ...teeth,
      [toothNumber]: {
        ...teeth[toothNumber],
        status,
      }
    });
  };

  // Componente para dibujar un diente
  const ToothIcon = ({ toothNumber, isSelected }: { toothNumber: number; isSelected: boolean }) => {
    const tooth = teeth[toothNumber];
    const statusColor = getStatusColor(tooth.status);
    const isMissing = tooth.status === 'missing';

    return (
      <Pressable
        style={[
          styles.toothContainer,
          isSelected && styles.toothSelected,
          { borderColor: isSelected ? colors.tint : colors.border }
        ]}
        onPress={() => setSelectedTooth(toothNumber)}
      >
        {isMissing ? (
          <View style={styles.missingTooth}>
            <Ionicons name="close" size={20} color="#6B7280" />
          </View>
        ) : (
          <View style={[styles.toothShape, { backgroundColor: statusColor }]}>
            <View style={styles.toothInner} />
          </View>
        )}
        <Text style={[styles.toothNumber, { color: colors.text }]}>
          {toothNumber}
        </Text>
      </Pressable>
    );
  };

  // Dividir dientes en cuadrantes (notación FDI)
  // Cuadrante 1: 18-11 (superior derecho)
  // Cuadrante 2: 21-28 (superior izquierdo)
  // Cuadrante 3: 38-31 (inferior izquierdo)
  // Cuadrante 4: 41-48 (inferior derecho)
  
  const upperRight = [18, 17, 16, 15, 14, 13, 12, 11];
  const upperLeft = [21, 22, 23, 24, 25, 26, 27, 28];
  const lowerLeft = [38, 37, 36, 35, 34, 33, 32, 31];
  const lowerRight = [41, 42, 43, 44, 45, 46, 47, 48];

  const statuses: ToothStatus[] = ['healthy', 'cavity', 'filled', 'root_canal', 'crown', 'missing', 'to_extract'];

  // Crear un arco único continuo (forma de U/herradura)
  const getArchPosition = (index: number) => {
    // 16 dientes total (0-15), centro entre índice 7 y 8
    const center = 7.5;
    const distanceFromCenter = index - center;
    
    // Curva suave y leve
    const verticalOffset = Math.pow(distanceFromCenter / 8, 2) * 25; // Profundidad leve
    const horizontalOffset = Math.abs(distanceFromCenter) * 1.2; // Apertura sutil
    
    return { vertical: verticalOffset, horizontal: horizontalOffset };
  };

  // Referencias para ScrollViews
  const upperScrollRef = useRef<ScrollView>(null);
  const lowerScrollRef = useRef<ScrollView>(null);

  // Centrar scroll al montar
  useEffect(() => {
    const centerScroll = () => {
      const scrollToCenter = 185; // Ajustado para que la línea quede entre 11-21
      upperScrollRef.current?.scrollTo({ x: scrollToCenter, animated: false });
      lowerScrollRef.current?.scrollTo({ x: scrollToCenter, animated: false });
    };
    // Timeout para asegurar que el layout esté listo
    setTimeout(centerScroll, 100);
  }, []);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </Pressable>
        <View style={styles.headerContent}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Odontograma</Text>
          <Text style={[styles.headerSubtitle, { color: colors.textSecondary }]}>
            {patient.firstName} {patient.lastName}
          </Text>
        </View>
      </View>

      <View style={styles.mainContent}>
        {/* Odontograma Visual - Forma de Boca Abierta */}
        <View style={[styles.odontogramContainer, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
          
          {/* Container para ambas arcadas */}
          <View style={styles.archesContainer}>
            {/* Arcada Superior (curva hacia abajo) */}
            <View style={styles.upperArch}>
              <ScrollView 
                ref={upperScrollRef}
                horizontal 
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.upperArchScrollContent}
              >
                <View style={styles.archRow}>
                  {upperRight.map((num, index) => {
                    const pos = getArchPosition(index);
                    return (
                      <View 
                        key={num} 
                        style={[
                          styles.toothWrapper,
                          { 
                            transform: [
                              { translateY: pos.vertical },
                              { translateX: -pos.horizontal }
                            ]
                          }
                        ]}
                      >
                        <ToothIcon toothNumber={num} isSelected={selectedTooth === num} />
                      </View>
                    );
                  })}
                  {upperLeft.map((num, index) => {
                    const pos = getArchPosition(8 + index);
                    return (
                      <View 
                        key={num} 
                        style={[
                          styles.toothWrapper,
                          { 
                            transform: [
                              { translateY: pos.vertical },
                              { translateX: pos.horizontal }
                            ]
                          }
                        ]}
                      >
                        <ToothIcon toothNumber={num} isSelected={selectedTooth === num} />
                      </View>
                    );
                  })}
                </View>
              </ScrollView>
            </View>

            {/* Arcada Inferior (curva hacia arriba) */}
            <View style={styles.lowerArch}>
              <ScrollView 
                ref={lowerScrollRef}
                horizontal 
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.lowerArchScrollContent}
              >
                <View style={styles.archRow}>
                  {lowerRight.map((num, index) => {
                    const pos = getArchPosition(index);
                    return (
                      <View 
                        key={num} 
                        style={[
                          styles.toothWrapper,
                          { 
                            transform: [
                              { translateY: -pos.vertical },
                              { translateX: -pos.horizontal }
                            ]
                          }
                        ]}
                      >
                        <ToothIcon toothNumber={num} isSelected={selectedTooth === num} />
                      </View>
                    );
                  })}
                  {lowerLeft.map((num, index) => {
                    const pos = getArchPosition(8 + index);
                    return (
                      <View 
                        key={num} 
                        style={[
                          styles.toothWrapper,
                          { 
                            transform: [
                              { translateY: -pos.vertical },
                              { translateX: pos.horizontal }
                            ]
                          }
                        ]}
                      >
                        <ToothIcon toothNumber={num} isSelected={selectedTooth === num} />
                      </View>
                    );
                  })}
                </View>
              </ScrollView>
            </View>

            {/* Indicador flotante en el centro (posición absoluta) */}
            <View style={styles.floatingIndicator}>
              {/* Flecha izquierda */}
              <View style={[styles.scrollArrow, { left: 10 }]}>
                <Ionicons name="chevron-back" size={20} color={colors.textSecondary} />
              </View>
              
              {/* Info del diente seleccionado */}
              {selectedTooth && (
                <View style={[styles.quickInfo, { 
                  backgroundColor: colorScheme === 'dark' ? 'rgba(13, 38, 38, 0.95)' : 'rgba(232, 245, 241, 0.95)',
                  borderRadius: 12,
                  paddingHorizontal: 16,
                  paddingVertical: 8,
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.25,
                  shadowRadius: 3.84,
                  elevation: 5,
                }]}>
                  <Text style={[styles.quickInfoNumber, { color: colors.tint }]}>
                    {selectedTooth}
                  </Text>
                  <View style={[styles.quickInfoBadge, { backgroundColor: getStatusColor(teeth[selectedTooth].status) }]}>
                    <Ionicons 
                      name={getStatusIcon(teeth[selectedTooth].status) as any} 
                      size={16} 
                      color="#fff" 
                    />
                  </View>
                </View>
              )}
              
              {/* Flecha derecha */}
              <View style={[styles.scrollArrow, { right: 10 }]}>
                <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
              </View>
            </View>
          </View>
        </View>

        {/* Panel de Control - Scroll independiente */}
        <ScrollView style={styles.controlPanel} showsVerticalScrollIndicator={false}>
          {selectedTooth ? (
            <View style={[styles.statusSection, { backgroundColor: colors.card }]}>
              <View style={styles.statusHeader}>
                <Text style={[styles.toothTitle, { color: colors.text }]}>
                  Pieza {selectedTooth}
                </Text>
                <View style={[styles.statusBadge, { backgroundColor: getStatusColor(teeth[selectedTooth].status) }]}>
                  <Text style={styles.statusBadgeText}>
                    {getStatusLabel(teeth[selectedTooth].status)}
                  </Text>
                </View>
              </View>

              <View style={styles.statusGrid}>
                {statuses.map((status) => (
                  <Pressable
                    key={status}
                    style={[
                      styles.statusButton,
                      { 
                        backgroundColor: teeth[selectedTooth].status === status 
                          ? getStatusColor(status)
                          : colors.backgroundSecondary,
                        borderColor: colors.border,
                      }
                    ]}
                    onPress={() => updateToothStatus(selectedTooth, status)}
                  >
                    <Ionicons 
                      name={getStatusIcon(status) as any} 
                      size={20} 
                      color={teeth[selectedTooth].status === status ? '#fff' : colors.text}
                    />
                    <Text style={[
                      styles.statusButtonText,
                      { color: teeth[selectedTooth].status === status ? '#fff' : colors.text }
                    ]}>
                      {getStatusLabel(status)}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>
          ) : (
            <View style={[styles.emptyState, { backgroundColor: colors.card }]}>
              <Ionicons name="hand-left-outline" size={48} color={colors.textSecondary} />
              <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
                Selecciona un diente para editar su estado
              </Text>
            </View>
          )}

          {/* Leyenda */}
          <View style={[styles.legendSection, { backgroundColor: colors.card }]}>
            <Text style={[styles.legendTitle, { color: colors.text }]}>Leyenda</Text>
            <View style={styles.legendGrid}>
              {statuses.map((status) => (
                <View key={status} style={styles.legendItem}>
                  <View style={[styles.legendColor, { backgroundColor: getStatusColor(status) }]} />
                  <Text style={[styles.legendText, { color: colors.text }]}>
                    {getStatusLabel(status)}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        </ScrollView>
      </View>

      {/* Footer con botón guardar */}
      <View style={[styles.footer, { backgroundColor: colors.card, borderTopColor: colors.border }]}>
        <Pressable 
          style={[styles.saveButton, { backgroundColor: colors.tint }]}
          onPress={() => {
            // Aquí se guardaría el odontograma
            alert('Odontograma guardado');
          }}
        >
          <Ionicons name="checkmark-circle" size={24} color="#fff" />
          <Text style={styles.saveButtonText}>Guardar Odontograma</Text>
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
  mainContent: {
    flex: 1,
  },
  odontogramContainer: {
    paddingVertical: 30,
    borderBottomWidth: 1,
  },
  archesContainer: {
    position: 'relative',
    width: '100%',
  },
  upperArch: {
    marginBottom: 30,
  },
  lowerArch: {
    marginTop: 30,
  },
  archScrollContent: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    alignItems: 'center',
  },
  upperArchScrollContent: {
    paddingHorizontal: 16,
    paddingTop: 5,
    paddingBottom: 30,
    alignItems: 'center',
  },
  lowerArchScrollContent: {
    paddingHorizontal: 16,
    paddingTop: 30,
    paddingBottom: 5,
    alignItems: 'center',
  },
  archRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-start',
    gap: 3,
  },
  toothWrapper: {
    // Transform se aplica dinámicamente
  },
  floatingIndicator: {
    position: 'absolute',
    top: '50%',
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -20,
    pointerEvents: 'none',
  },
  scrollArrow: {
    position: 'absolute',
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    borderRadius: 20,
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  quickInfoNumber: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  quickInfoBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  controlPanel: {
    flex: 1,
    padding: 16,
  },
  statusSection: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  statusHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  toothTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusBadgeText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
  emptyState: {
    padding: 40,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 16,
  },
  emptyText: {
    marginTop: 12,
    fontSize: 14,
    textAlign: 'center',
  },
  legendSection: {
    padding: 16,
    borderRadius: 12,
  },
  legendTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  toothContainer: {
    alignItems: 'center',
    padding: 4,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: 'transparent',
    gap: 2,
    minWidth: 44,
    minHeight: 44,
    justifyContent: 'center',
  },
  toothSelected: {
    backgroundColor: 'rgba(0, 168, 150, 0.2)',
    borderColor: '#00A896',
  },
  missingTooth: {
    width: 32,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0.3,
  },
  toothShape: {
    width: 32,
    height: 40,
    borderRadius: 16,
    borderBottomLeftRadius: 6,
    borderBottomRightRadius: 6,
    opacity: 0.9,
  },
  toothInner: {
    position: 'absolute',
    top: 2,
    left: 2,
    right: 2,
    bottom: 2,
    borderRadius: 14,
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  toothNumber: {
    fontSize: 10,
    fontWeight: '600',
  },
  statusGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  statusButton: {
    width: '48%',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    gap: 8,
    borderWidth: 1,
  },
  statusButtonText: {
    fontSize: 13,
    fontWeight: '600',
  },
  legendGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    width: '45%',
  },
  legendColor: {
    width: 16,
    height: 16,
    borderRadius: 4,
  },
  legendText: {
    fontSize: 13,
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
