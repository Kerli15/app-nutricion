import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, TouchableOpacity, Switch, Modal, Image } from 'react-native';
import { User, Activity, Clock, ShieldAlert, Save, BookOpen, Droplet, X } from 'lucide-react-native';
import { nutricionStore } from '../store/nutricionStore';

export default function ProfileScreen({ navigation }) {
  const { userProfile, updateProfile, agua, checkResetAgua, toggleVasoAgua, savedRecipes } = nutricionStore();

  const [peso, setPeso] = useState(userProfile.peso);
  const [altura, setAltura] = useState(userProfile.altura);
  const [alergias, setAlergias] = useState(userProfile.alergias);
  const [pocoTiempo, setPocoTiempo] = useState(userProfile.pocoTiempo);

  // Estado para el Modal de Recetas Guardadas
  const [modalVisible, setModalVisible] = useState(false);

  // Al cargar la pantalla, verificamos si hay que reiniciar el agua (pasaron 24h)
  useEffect(() => {
    checkResetAgua();
  }, []);

  const handleSave = () => {
    updateProfile({ peso, altura, alergias, pocoTiempo });
    // Navegamos al Dashboard al guardar
    navigation.navigate('Principal');
  };

  // Dibujamos los 8 vasos de agua
  const renderWaterGlasses = () => {
    const glasses = [];
    for (let i = 0; i < 8; i++) {
      const isFilled = i < agua.vasosTomados;
      glasses.push(
        <TouchableOpacity 
          key={i} 
          onPress={() => toggleVasoAgua(i)}
          style={[styles.glassContainer, isFilled && styles.glassFilledContainer]}
        >
          <Droplet color={isFilled ? "#FFFFFF" : "#3498DB"} size={26} />
        </TouchableOpacity>
      );
    }
    return glasses;
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#F5F9F6' }}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* Encabezado */}
        <View style={styles.header}>
          <Text style={styles.title}>Tu Perfil</Text>
          <Text style={styles.subtitle}>Personaliza tus datos y registra tu hidratación.</Text>
        </View>

        {/* 1. Botón de Recetas Guardadas (Nuevo) */}
        <TouchableOpacity style={styles.recipesButton} onPress={() => setModalVisible(true)}>
          <View style={styles.recipesButtonContent}>
            <BookOpen color="#FFFFFF" size={24} />
            <Text style={styles.recipesButtonText}>Mis Recetas Guardadas</Text>
          </View>
        </TouchableOpacity>

        {/* 2. Panel de Hidratación (Nuevo) */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Droplet color="#3498DB" size={22} />
            <Text style={styles.cardTitle}>Registro de Hidratación (2L)</Text>
          </View>
          <Text style={styles.waterSubtitle}>8 vasos diarios. Se reinicia cada 24 horas.</Text>
          
          <View style={styles.waterGrid}>
            {renderWaterGlasses()}
          </View>
          <Text style={styles.waterStatusText}>
            Llevas {agua.vasosTomados} de 8 vasos ({agua.vasosTomados * 0.25}L)
          </Text>
        </View>

        {/* 3. Datos Físicos (Rediseñado) */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <User color="#588157" size={22} />
            <Text style={styles.cardTitle}>Medidas Básicas</Text>
          </View>
          <View style={styles.row}>
            <View style={styles.inputContainerHalf}>
              <Text style={styles.label}>Peso (kg)</Text>
              <TextInput 
                style={styles.input} keyboardType="numeric" placeholder="Ej. 70"
                value={peso} onChangeText={setPeso}
              />
            </View>
            <View style={styles.inputContainerHalf}>
              <Text style={styles.label}>Altura (cm)</Text>
              <TextInput 
                style={styles.input} keyboardType="numeric" placeholder="Ej. 175"
                value={altura} onChangeText={setAltura}
              />
            </View>
          </View>
        </View>

        {/* 4. Restricciones (Rediseñado) */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <ShieldAlert color="#E74C3C" size={22} />
            <Text style={styles.cardTitle}>Alergias o Restricciones</Text>
          </View>
          <TextInput 
            style={[styles.input, { height: 90, textAlignVertical: 'top' }]} 
            multiline={true}
            placeholder="Ej. Intolerante a la lactosa, dieta vegana..."
            value={alergias} onChangeText={setAlergias}
          />
        </View>

        {/* 5. Estilo de vida (Rediseñado) */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Clock color="#F39C12" size={22} />
            <Text style={styles.cardTitle}>Preferencias de Cocina</Text>
          </View>
          <View style={styles.switchContainer}>
            <Text style={styles.switchLabel}>Prefiero recetas rápidas (menos de 20 min)</Text>
            <Switch 
              trackColor={{ false: "#E0E6ED", true: "#588157" }}
              thumbColor={"#FFFFFF"}
              onValueChange={setPocoTiempo}
              value={pocoTiempo}
            />
          </View>
        </View>

        {/* Botón Guardar */}
        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Save color="#fff" size={20} style={{ marginRight: 8 }} />
          <Text style={styles.saveButtonText}>Guardar Cambios</Text>
        </TouchableOpacity>

      </ScrollView>

      {/* --- MODAL FLOTANTE DE RECETAS GUARDADAS --- */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            
            {/* Header del Modal */}
            <View style={styles.modalHeader}>
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <BookOpen color="#588157" size={24} style={{marginRight: 10}} />
                <Text style={styles.modalTitle}>Tus Recetas</Text>
              </View>
              <TouchableOpacity onPress={() => setModalVisible(false)} style={styles.closeModalBtn}>
                <X color="#95A5A6" size={24} />
              </TouchableOpacity>
            </View>

            {/* Contenido del Modal */}
            {savedRecipes && savedRecipes.length > 0 ? (
              <ScrollView style={{maxHeight: 350, marginTop: 10, marginBottom: 15}} showsVerticalScrollIndicator={false}>
                {savedRecipes.map((recipe, index) => (
                  <View key={index} style={{backgroundColor: '#F5F9F6', borderRadius: 15, padding: 15, marginBottom: 10, flexDirection: 'row', alignItems: 'center'}}>
                    <View style={{width: 60, height: 60, borderRadius: 10, backgroundColor: '#E0E6ED', overflow: 'hidden', marginRight: 15}}>
                      {recipe.imagenUrl ? (
                        <Image source={{uri: recipe.imagenUrl}} style={{width: '100%', height: '100%'}} />
                      ) : (
                        <BookOpen color="#95A5A6" size={30} style={{alignSelf: 'center', marginTop: 15}} />
                      )}
                    </View>
                    <View style={{flex: 1}}>
                      <Text style={{fontSize: 16, fontWeight: 'bold', color: '#2C3E50', marginBottom: 4}}>{recipe.titulo}</Text>
                      <View style={{flexDirection: 'row', alignItems: 'center'}}>
                        <Clock color="#7F8C8D" size={14} style={{marginRight: 4}} />
                        <Text style={{fontSize: 13, color: '#7F8C8D', marginRight: 12}}>{recipe.tiempo} min</Text>
                        <Activity color="#E74C3C" size={14} style={{marginRight: 4}} />
                        <Text style={{fontSize: 13, color: '#7F8C8D'}}>{recipe.calorias} kcal</Text>
                      </View>
                    </View>
                  </View>
                ))}
              </ScrollView>
            ) : (
              <View style={styles.modalBody}>
                <BookOpen color="#E0E6ED" size={60} style={{marginBottom: 15}} />
                <Text style={styles.modalEmptyText}>Aún no has guardado ninguna receta.</Text>
                <Text style={styles.modalEmptySubtext}>¡Usa la Inteligencia Artificial para generar recetas y guárdalas aquí!</Text>
              </View>
            )}

            <TouchableOpacity style={styles.modalCloseButton} onPress={() => setModalVisible(false)}>
              <Text style={styles.modalCloseButtonText}>Volver al Perfil</Text>
            </TouchableOpacity>

          </View>
        </View>
      </Modal>

    </View>
  );
}

// === ESTILOS ===
const styles = StyleSheet.create({
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 30,
    paddingBottom: 40,
  },
  header: { marginBottom: 25 },
  title: { fontSize: 28, fontWeight: '900', color: '#2C3E50', letterSpacing: -0.5 },
  subtitle: { fontSize: 15, color: '#7F8C8D', marginTop: 5 },
  
  recipesButton: {
    backgroundColor: '#588157',
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#588157',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  recipesButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  recipesButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 12,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginLeft: 10,
  },
  
  // Estilos del Agua
  waterSubtitle: {
    fontSize: 13,
    color: '#95A5A6',
    marginBottom: 15,
    marginTop: -5,
  },
  waterGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 10,
  },
  glassContainer: {
    width: '22%',
    aspectRatio: 1,
    backgroundColor: '#F0F8FF',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D4E6F1',
  },
  glassFilledContainer: {
    backgroundColor: '#3498DB',
    borderColor: '#2980B9',
    shadowColor: '#3498DB',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 2,
  },
  waterStatusText: {
    textAlign: 'center',
    marginTop: 15,
    fontSize: 15,
    fontWeight: '600',
    color: '#2C3E50',
  },

  // Estilos de los inputs
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  inputContainerHalf: { width: '48%' },
  label: { fontSize: 14, color: '#7F8C8D', marginBottom: 8, fontWeight: '500', marginLeft: 4 },
  input: { 
    backgroundColor: '#F5F9F6', 
    borderWidth: 1, 
    borderColor: '#E0E6ED', 
    borderRadius: 15, 
    paddingHorizontal: 15, 
    paddingVertical: 14, 
    fontSize: 16, 
    color: '#2C3E50' 
  },
  switchContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  switchLabel: { fontSize: 15, color: '#34495E', flex: 1, paddingRight: 10 },
  
  saveButton: { 
    backgroundColor: '#2C3E50', 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    paddingVertical: 18, 
    borderRadius: 20, 
    marginBottom: 20, 
    shadowColor: '#2C3E50', 
    shadowOffset: { width: 0, height: 5 }, 
    shadowOpacity: 0.2, 
    shadowRadius: 8, 
    elevation: 5 
  },
  saveButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },

  // Estilos del Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 30,
    padding: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 10,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2C3E50',
  },
  closeModalBtn: {
    padding: 5,
    backgroundColor: '#F5F9F6',
    borderRadius: 15,
  },
  modalBody: {
    alignItems: 'center',
    paddingVertical: 30,
  },
  modalEmptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C3E50',
    textAlign: 'center',
    marginBottom: 10,
  },
  modalEmptySubtext: {
    fontSize: 15,
    color: '#7F8C8D',
    textAlign: 'center',
    paddingHorizontal: 10,
  },
  modalCloseButton: {
    backgroundColor: '#588157',
    paddingVertical: 16,
    borderRadius: 15,
    alignItems: 'center',
    marginTop: 10,
  },
  modalCloseButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  }
});