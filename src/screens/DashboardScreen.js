import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

export default function DashboardScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>NutrIA</Text>
      <Text style={styles.subtitle}>Tu gestor nutricional</Text>
      
      <Button 
        title="Configurar mi Perfil" 
        onPress={() => navigation.navigate('Profile')} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#588157',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 30,
  },
  Button: {
    color: '#ffff',
    backgroundColor: '#588157'
  }
});