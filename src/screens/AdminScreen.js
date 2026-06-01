import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { ShieldAlert, Users, Trash2, LogOut, Activity } from 'lucide-react-native';
import { BarChart, LineChart } from 'react-native-gifted-charts';
import { nutricionStore } from '../store/nutricionStore';

export default function AdminScreen({ navigation }) {
  const { registeredUsers, deleteRegisteredUser } = nutricionStore();
  // --- MOCK DATA PARA GRÁFICOS ---
  // Datos para el gráfico de barras (Activos vs Inactivos)
  const barData = [
    { value: 120, label: 'Activos', frontColor: '#588157' },
    { value: 15, label: 'Inactivos', frontColor: '#E74C3C' },
  ];

  // Datos para el gráfico de líneas (Crecimiento Mes a Mes)
  const lineData = [
    { value: 20, label: 'Ene' },
    { value: 45, label: 'Feb' },
    { value: 70, label: 'Mar' },
    { value: 85, label: 'Abr' },
    { value: 135, label: 'May' },
  ];

  // Los usuarios se obtienen dinámicamente de registeredUsers

  // --- FUNCIONES ---
  const handleLogout = () => {
    navigation.replace('Login');
  };

  const handleDeleteUser = (userId, userName) => {
    Alert.alert(
      "Eliminar Usuario",
      `¿Estás seguro de que deseas eliminar permanentemente a ${userName} de la base de datos?\n\nEsta acción no se puede deshacer.`,
      [
        { text: "Cancelar", style: "cancel" },
        { 
          text: "Sí, Eliminar", 
          style: "destructive",
          onPress: () => {
            // Eliminamos al usuario del almacenamiento persistente
            deleteRegisteredUser(userId);
          }
        }
      ]
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        
        {/* Encabezado */}
        <View style={styles.header}>
          <View style={styles.headerTitleRow}>
            <ShieldAlert color="#588157" size={32} />
            <Text style={styles.title}>Panel de Control</Text>
          </View>
          <Text style={styles.subtitle}>Gestión de usuarios y métricas de NutrIA.</Text>
          
          <TouchableOpacity style={styles.logoutButtonTop} onPress={handleLogout}>
            <LogOut color="#E74C3C" size={18} />
            <Text style={styles.logoutTextTop}>Salir</Text>
          </TouchableOpacity>
        </View>

        {/* Tarjeta de Estadísticas: Total de Usuarios */}
        <View style={styles.statsCard}>
          <View style={styles.statsHeader}>
            <Users color="#4A90E2" size={24} />
            <Text style={styles.statsTitle}>Total de Usuarios</Text>
          </View>
          <Text style={styles.mainStatValue}>135</Text>
          <Text style={styles.subStatValue}>+12% respecto al mes pasado</Text>
        </View>

        {/* Gráfico de Líneas (Crecimiento) */}
        <View style={styles.chartCard}>
          <View style={styles.statsHeader}>
            <Activity color="#2ECC71" size={20} />
            <Text style={styles.chartCardTitle}>Crecimiento Mensual</Text>
          </View>
          <View style={styles.chartWrapper}>
            <LineChart
              data={lineData}
              color="#588157"
              thickness={3}
              dataPointsColor="#344e41"
              hideRules
              yAxisTextStyle={{color: '#7F8C8D'}}
              xAxisLabelTextStyle={{color: '#7F8C8D'}}
              spacing={55}
              height={140}
            />
          </View>
        </View>

        {/* Gráfico de Barras (Activos vs Inactivos) */}
        <View style={styles.chartCard}>
          <Text style={styles.chartCardTitle}>Estado de la Comunidad</Text>
          <View style={styles.chartWrapper}>
            <BarChart
              data={barData}
              barWidth={60}
              spacing={80}
              roundedTop
              hideRules
              xAxisThickness={1}
              yAxisThickness={0}
              xAxisColor={'#E0E6ED'}
              yAxisTextStyle={{color: '#7F8C8D'}}
              height={150}
            />
          </View>
        </View>

        {/* Sección de Gestión de Usuarios Inactivos */}
        <View style={styles.managementSection}>
          <Text style={styles.managementTitle}>Limpieza de Usuarios</Text>
          <Text style={styles.managementSubtitle}>Usuarios inactivos por más de 60 días (2 meses).</Text>

          {registeredUsers.length === 0 ? (
            <View style={styles.emptyStateContainer}>
              <Text style={styles.emptyStateText}>Todos los usuarios están activos actualmente.</Text>
            </View>
          ) : (
            registeredUsers.map((user) => (
              <View key={user.id} style={styles.userListItem}>
                <View style={styles.userInfo}>
                  <Text style={styles.userName}>@{user.username}</Text>
                  <Text style={styles.userDetails}>Inactivo: {user.daysInactive} días</Text>
                  <Text style={styles.userDetails}>Última vez: {user.lastSeen}</Text>
                </View>
                
                <TouchableOpacity 
                  style={styles.deleteButton} 
                  onPress={() => handleDeleteUser(user.id, user.username)}
                >
                  <Trash2 color="#FFFFFF" size={18} />
                  <Text style={styles.deleteButtonText}>Eliminar</Text>
                </TouchableOpacity>
              </View>
            ))
          )}
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F9F6', // Tema claro unificado
    paddingTop: 45,
    paddingHorizontal: 20,
  },
  header: {
    marginBottom: 25,
    position: 'relative',
  },
  headerTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: '#2C3E50',
    marginLeft: 10,
  },
  subtitle: {
    fontSize: 15,
    color: '#7F8C8D',
    marginLeft: 42, // Para alinear con el texto
  },
  logoutButtonTop: {
    position: 'absolute',
    top: 5,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FDEDEC',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  logoutTextTop: {
    color: '#E74C3C',
    fontWeight: 'bold',
    marginLeft: 5,
  },
  
  // Tarjetas Estadísticas
  statsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  statsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  statsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#7F8C8D',
    marginLeft: 10,
  },
  mainStatValue: {
    fontSize: 48,
    fontWeight: '900',
    color: '#2C3E50',
  },
  subStatValue: {
    fontSize: 14,
    color: '#2ECC71',
    fontWeight: 'bold',
    marginTop: -5,
  },

  // Gráficos
  chartCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  chartCardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 20,
    marginLeft: 10,
  },
  chartWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Gestión de Usuarios
  managementSection: {
    marginTop: 10,
    marginBottom: 20,
  },
  managementTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 5,
  },
  managementSubtitle: {
    fontSize: 14,
    color: '#7F8C8D',
    marginBottom: 15,
  },
  userListItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 18,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
    borderLeftWidth: 4,
    borderLeftColor: '#E74C3C',
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 5,
  },
  userDetails: {
    fontSize: 13,
    color: '#7F8C8D',
  },
  deleteButton: {
    backgroundColor: '#E74C3C',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 12,
  },
  deleteButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginLeft: 6,
  },
  emptyStateContainer: {
    backgroundColor: '#EAFAF1',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
  },
  emptyStateText: {
    color: '#27AE60',
    fontWeight: '600',
  }
});
