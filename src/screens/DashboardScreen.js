import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Flame, Target, Sparkles, Activity, Droplet, ChevronRight } from 'lucide-react-native';
import { nutricionStore } from '../store/nutricionStore';
import { PieChart } from 'react-native-gifted-charts';
import { LinearGradient } from 'expo-linear-gradient';

export default function DashboardScreen({ navigation }) {
  const { userProfile, agua } = nutricionStore();

  const caloriasConsumidas = 1250;
  const caloriasMeta = 2000;
  const porcentajeCalorias = Math.round((caloriasConsumidas / caloriasMeta) * 100);

  const pieData = [
    { value: 120, color: '#4A90E2', text: 'Carbos' }, 
    { value: 45, color: '#FF9F43', text: 'Proteínas' },
    { value: 30, color: '#2ECC71', text: 'Grasas' }, 
  ];
  const totalMacros = pieData.reduce((acc, item) => acc + item.value, 0);

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
      
      {/* Encabezado Principal */}
      <View style={styles.header}>
        <View style={styles.headerTextContainer}>
          <Text style={styles.greeting}>¡Hola, Kerli! 👋</Text>
          <Text style={styles.subtitle}>
            {userProfile.peso ? `Peso: ${userProfile.peso}kg | ` : 'Perfil sin configurar. '}
            {userProfile.pocoTiempo ? 'Modo Rápido ⚡' : 'Modo Gourmet 🍳'}
          </Text>
        </View>
        <View style={styles.avatarContainer}>
          <Image 
            source={{uri: 'https://api.dicebear.com/7.x/avataaars/png?seed=Kerli&backgroundColor=e8f7e8'}} 
            style={styles.avatar} 
          />
        </View>
      </View>

      {/* Tarjeta Principal de Calorías (Gradiente) */}
      <LinearGradient 
        colors={['#588157', '#344e41']} 
        start={{ x: 0, y: 0 }} 
        end={{ x: 1, y: 1 }} 
        style={styles.gradientCard}
      >
        <View style={styles.gradientCardHeader}>
          <View style={styles.iconCircle}>
            <Flame color="#FF6B6B" size={24} />
          </View>
          <Text style={styles.gradientCardTitle}>Resumen de Hoy</Text>
          <TouchableOpacity style={styles.detailsButton}>
             <ChevronRight color="#FFFFFF" size={20} />
          </TouchableOpacity>
        </View>
        
        <View style={styles.statsContainer}>
          <View>
            <Text style={styles.mainStatWhite}>{caloriasConsumidas}</Text>
            <Text style={styles.subStatWhite}>consumidas / {caloriasMeta} kcal</Text>
          </View>
          <View style={styles.percentageCircle}>
            <Text style={styles.percentageText}>{porcentajeCalorias}%</Text>
          </View>
        </View>
        
        <View style={styles.progressBarBackground}>
          <LinearGradient 
            colors={['#A3B18A', '#DAD7CD']} 
            start={{ x: 0, y: 0 }} 
            end={{ x: 1, y: 0 }} 
            style={[styles.progressBarFill, { width: `${porcentajeCalorias}%` }]} 
          />
        </View>
      </LinearGradient>

      {/* Tarjeta de Nutrición e Hidratación Rápidas */}
      <View style={styles.rowCards}>
        <View style={styles.smallCard}>
          <Activity color="#4A90E2" size={28} />
          <Text style={styles.smallCardTitle}>Actividad</Text>
          <Text style={styles.smallCardValue}>450 kcal</Text>
        </View>
        <View style={styles.smallCard}>
          <Droplet color="#3498DB" size={28} />
          <Text style={styles.smallCardTitle}>Agua</Text>
          <Text style={styles.smallCardValue}>{agua ? (agua.vasosTomados * 0.25) : 0} L</Text>
        </View>
      </View>

      {/* Tarjeta de Macros con Gráfico Intuitivo */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Distribución de Macros</Text>
        <Text style={styles.cardSubtitle}>Basado en tu consumo de hoy</Text>
        
        <View style={styles.chartRow}>
          <PieChart
            data={pieData}
            focusOnPress={true}
            toggleFocusOnPress={true}
            radius={90}
            innerRadius={60}
            innerCircleColor={'#FFFFFF'}
          />
          
          {/* Leyenda en formato vertical de "píldoras" */}
          <View style={styles.legendContainer}>
            <View style={styles.legendPill}>
              <View style={[styles.colorDot, { backgroundColor: '#4A90E2' }]} />
              <View>
                <Text style={styles.legendTextTitle}>Carbos</Text>
                <Text style={styles.legendTextValue}>120g</Text>
              </View>
            </View>
            <View style={styles.legendPill}>
              <View style={[styles.colorDot, { backgroundColor: '#FF9F43' }]} />
              <View>
                <Text style={styles.legendTextTitle}>Proteínas</Text>
                <Text style={styles.legendTextValue}>45g</Text>
              </View>
            </View>
            <View style={styles.legendPill}>
              <View style={[styles.colorDot, { backgroundColor: '#2ECC71' }]} />
              <View>
                <Text style={styles.legendTextTitle}>Grasas</Text>
                <Text style={styles.legendTextValue}>30g</Text>
              </View>
            </View>
          </View>
        </View>
      </View>

    </ScrollView>
  );
}

// === ESTILOS ===
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#caf0c9',
    paddingHorizontal: 20,
    paddingTop: 45,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },
  headerTextContainer: {
    flex: 1,
  },
  greeting: {
    fontSize: 28,
    fontWeight: '900',
    color: '#2C3E50',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 15,
    color: '#588157', // Verde de tu paleta
    marginTop: 6,
    fontWeight: '500',
  },
  avatarContainer: {
    width: 55,
    height: 55,
    borderRadius: 27.5,
    backgroundColor: '#FFFFFF',
    elevation: 5,
    shadowColor: '#588157',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  gradientCard: {
    borderRadius: 25,
    padding: 22,
    marginBottom: 20,
    elevation: 8,
    shadowColor: '#344e41',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  gradientCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  gradientCardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginLeft: 12,
    flex: 1,
  },
  detailsButton: {
    padding: 5,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 20,
  },
  mainStatWhite: {
    fontSize: 42,
    fontWeight: '900',
    color: '#FFFFFF',
    lineHeight: 48,
  },
  subStatWhite: {
    fontSize: 15,
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '500',
  },
  percentageCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  percentageText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  progressBarBackground: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  rowCards: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  smallCard: {
    backgroundColor: '#FFFFFF',
    width: '48%',
    borderRadius: 20,
    padding: 18,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 5,
  },
  smallCardTitle: {
    fontSize: 15,
    color: '#7F8C8D',
    marginTop: 12,
    fontWeight: '500',
  },
  smallCardValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginTop: 4,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    padding: 22,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    marginBottom: 25,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2C3E50',
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#95A5A6',
    marginTop: 2,
    marginBottom: 20,
  },
  chartRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  legendContainer: {
    flex: 1,
    marginLeft: 15,
    justifyContent: 'center',
  },
  legendPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F7F9FC',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 12,
    marginBottom: 8,
  },
  colorDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  legendTextTitle: {
    fontSize: 13,
    color: '#7F8C8D',
    fontWeight: '500',
  },
  legendTextValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2C3E50',
  },
  transparentSection: {
    marginBottom: 25,
    paddingHorizontal: 5,
  },
  sectionTitleTransparent: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2C3E50',
  },
  sectionSubtitleTransparent: {
    fontSize: 14,
    color: '#95A5A6',
    marginTop: 2,
    marginBottom: 20,
  },
});