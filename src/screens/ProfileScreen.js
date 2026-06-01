import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { User, Activity, Clock, ShieldAlert, Save } from 'lucide-react-native';
import { nutricionStore } from '../store/nutricionStore'; // Importamos Zustand

export default function ProfileScreen({ navigation }) {
  // Extraemos el estado actual y la función de actualización de Zustand
  const { userProfile, updateProfile } = nutricionStore();

  // Estados locales para el formulario (se inicializan con lo que haya en Zustand)
  const [peso, setPeso] = useState(userProfile.peso);
  const [altura, setAltura] = useState(userProfile.altura);
  const [alergias, setAlergias] = useState(userProfile.alergias);
  const [pocoTiempo, setPocoTiempo] = useState(userProfile.pocoTiempo);

  const handleSave = () => {
    // Guardamos los datos en la tienda global de Zustand
    updateProfile({
      peso,
      altura,
      alergias,
      pocoTiempo
    });
    
    // Regresamos al Dashboard
    navigation.goBack();
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Tu Perfil Nutricional</Text>
        <Text style={styles.subtitle}>Estos datos ayudarán a la IA a personalizar tus recetas y calcular tus calorías.</Text>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <User color="#4A90E2" size={20} />
          <Text style={styles.sectionTitle}>Medidas Básicas</Text>
        </View>
        <View style={styles.row}>
          <View style={styles.inputContainerHalf}>
            <Text style={styles.label}>Peso (kg)</Text>
            <TextInput 
              style={styles.input} 
              keyboardType="numeric" 
              placeholder="Ej. 70"
              value={peso}
              onChangeText={setPeso}
            />
          </View>
          <View style={styles.inputContainerHalf}>
            <Text style={styles.label}>Altura (cm)</Text>
            <TextInput 
              style={styles.input} 
              keyboardType="numeric" 
              placeholder="Ej. 175"
              value={altura}
              onChangeText={setAltura}
            />
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <ShieldAlert color="#E74C3C" size={20} />
          <Text style={styles.sectionTitle}>Restricciones y Alergias</Text>
        </View>
        <TextInput 
          style={[styles.input, { height: 80, textAlignVertical: 'top' }]} 
          multiline={true}
          placeholder="Ej. Intolerante a la lactosa, alergia al maní..."
          value={alergias}
          onChangeText={setAlergias}
        />
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Clock color="#F39C12" size={20} />
          <Text style={styles.sectionTitle}>Estilo de Vida</Text>
        </View>
        <View style={styles.switchContainer}>
          <Text style={styles.switchLabel}>Busco recetas rápidas (menos de 20 min)</Text>
          <Switch 
            trackColor={{ false: "#767577", true: "#81b0ff" }}
            thumbColor={pocoTiempo ? "#4A90E2" : "#f4f3f4"}
            onValueChange={setPocoTiempo}
            value={pocoTiempo}
          />
        </View>
      </View>

      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Save color="#fff" size={20} style={{ marginRight: 8 }} />
        <Text style={styles.saveButtonText}>Guardar Perfil</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

// === ESTILOS (Se mantienen exactamente iguales) ===
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#d8f7d7', paddingHorizontal: 20 },
  header: { marginTop: 30, marginBottom: 25 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#2C3E50' },
  subtitle: { fontSize: 15, color: '#7F8C8D', marginTop: 8, lineHeight: 22 },
  section: { backgroundColor: '#FFFFFF', borderRadius: 15, padding: 15, marginBottom: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 5, elevation: 2 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: '#2C3E50', marginLeft: 8 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  inputContainerHalf: { width: '48%' },
  label: { fontSize: 14, color: '#7F8C8D', marginBottom: 6, fontWeight: '500' },
  input: { backgroundColor: '#F7F9FC', borderWidth: 1, borderColor: '#E0E6ED', borderRadius: 10, paddingHorizontal: 15, paddingVertical: 12, fontSize: 16, color: '#2C3E50' },
  switchContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 5 },
  switchLabel: { fontSize: 15, color: '#34495E', flex: 1, paddingRight: 10 },
  saveButton: { backgroundColor: '#27AE60', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 16, borderRadius: 15, marginBottom: 40, shadowColor: '#27AE60', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 5 },
  saveButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' }
});