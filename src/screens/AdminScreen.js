import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { ShieldAlert, ArrowLeft } from 'lucide-react-native';

export default function AdminScreen({ navigation }) {
  const handleLogout = () => {
    // Para salir, reemplazamos la vista de nuevo con el Login
    navigation.replace('Login');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <ShieldAlert color="#FFFFFF" size={50} />
        <Text style={styles.title}>Panel de Administrador</Text>
        <Text style={styles.subtitle}>Sección exclusiva para gestión interna.</Text>
      </View>
      
      <View style={styles.card}>
        <Text style={styles.cardText}>Aquí podrás, más adelante, visualizar todos los usuarios registrados, modificar permisos y alimentar la base de datos de recetas de la IA.</Text>
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <ArrowLeft color="#FFFFFF" size={20} style={{ marginRight: 10 }} />
        <Text style={styles.logoutText}>Cerrar Sesión Segura</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2C3E50', // Color oscuro y serio para el admin
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 15,
  },
  subtitle: {
    fontSize: 16,
    color: '#95A5A6',
    marginTop: 5,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#34495E',
    padding: 25,
    borderRadius: 20,
    marginBottom: 40,
  },
  cardText: {
    color: '#ECF0F1',
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
  },
  logoutButton: {
    flexDirection: 'row',
    backgroundColor: '#E74C3C',
    paddingVertical: 15,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoutText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  }
});
