import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator, Image, Alert } from 'react-native';
import { Sparkles, Clock, Flame, BookOpen, RefreshCw, ChevronLeft, CheckCircle } from 'lucide-react-native';
import { nutricionStore } from '../store/nutricionStore';

export default function RecipeAIScreen() {
  // Estados para capturar las opciones seleccionadas por el usuario
  const [comida, setComida] = useState('');
  const [tiempo, setTiempo] = useState('');
  const [antojo, setAntojo] = useState('');
  
  // Estados para la carga y resultado
  const [isLoading, setIsLoading] = useState(false);
  const [recetaGenerada, setRecetaGenerada] = useState(null);

  // Opciones de la encuesta rápida
  const opcionesComida = ['Desayuno', 'Almuerzo', 'Cena', 'Snack'];
  const opcionesTiempo = ['< 15 min', '30 min', 'Tengo tiempo', 'Para llevar'];
  const opcionesAntojo = ['Salado', 'Dulce', 'Saludable', 'Sorpresa'];

  const generarReceta = () => {
    if (!comida || !tiempo || !antojo) {
      Alert.alert("Campos incompletos", "Por favor selecciona una opción de cada categoría.");
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      
      // Lógica de mocks variados dependiendo de las opciones elegidas
      let mockRecipe = {};

      if (comida === 'Desayuno' && tiempo === '< 15 min') {
        mockRecipe = {
          titulo: `Tostadas Francesas Express (${antojo})`,
          calorias: 320,
          tiempo: 10,
          ingredientes: ['2 rebanadas de pan integral', '1 huevo', 'Chorrito de leche', 'Miel o mermelada'],
          pasos: '1. Bate el huevo con la leche.\n2. Remoja el pan por ambos lados.\n3. Cocina a la plancha por 2 min de cada lado.',
          imagenUrl: 'https://images.unsplash.com/photo-1484723091791-c0e7e53c4573?q=80&w=1000&auto=format&fit=crop'
        };
      } else if (comida === 'Almuerzo' && tiempo === '30 min') {
        mockRecipe = {
          titulo: `Ensalada César Proteica (${antojo})`,
          calorias: 450,
          tiempo: 25,
          ingredientes: ['Pechuga de pollo a la plancha', 'Lechuga romana', 'Aderezo ligero', 'Crutones integrales'],
          pasos: '1. Pica el pollo y cocínalo.\n2. Lava y corta la lechuga.\n3. Mezcla todo en un bowl grande con el aderezo.',
          imagenUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1000&auto=format&fit=crop'
        };
      } else if (comida === 'Cena' && tiempo === 'Tengo tiempo') {
        mockRecipe = {
          titulo: `Salmón al Horno con Espárragos`,
          calorias: 550,
          tiempo: 45,
          ingredientes: ['1 filete de salmón', 'Manojo de espárragos', 'Limón y especias', 'Aceite de oliva'],
          pasos: '1. Sazona el salmón con limón y especias.\n2. Coloca todo en una bandeja de horno.\n3. Hornea por 25 minutos a 180°C.',
          imagenUrl: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=1000&auto=format&fit=crop'
        };
      } else if (comida === 'Snack' && tiempo === 'Para llevar') {
        mockRecipe = {
          titulo: `Bolitas Energéticas de Avena`,
          calorias: 200,
          tiempo: 5,
          ingredientes: ['1 taza de avena', 'Crema de maní', 'Miel', 'Chispas de chocolate oscuro'],
          pasos: '1. Mezcla todos los ingredientes crudos.\n2. Forma bolitas con las manos.\n3. Llévalas en un tupper.',
          imagenUrl: 'https://images.unsplash.com/photo-1605296830714-7caca9964147?q=80&w=1000&auto=format&fit=crop'
        };
      } else {
        // Receta genérica para cualquier otra combinación
        mockRecipe = {
          titulo: `Bowl Saludable de ${comida} ${antojo}`,
          calorias: 400,
          tiempo: tiempo === '< 15 min' ? 12 : 35,
          ingredientes: ['Base de quinoa o avena', 'Proteína de tu elección', 'Vegetales o frutas de temporada', 'Aderezo ligero'],
          pasos: '1. Prepara tu base favorita.\n2. Cocina rápidamente la proteína.\n3. Mezcla en un bowl hondo y disfruta.',
          imagenUrl: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=1000&auto=format&fit=crop'
        };
      }
      
      setRecetaGenerada(mockRecipe);
    }, 2000);
  };

  const handleGuardarReceta = () => {
    nutricionStore.getState().saveRecipe(recetaGenerada);
    Alert.alert("¡Guardada!", "Tu receta ha sido guardada exitosamente en tu Perfil.");
  };

  const reiniciarEncuesta = () => {
    setRecetaGenerada(null);
    setComida('');
    setTiempo('');
    setAntojo('');
  };

  // --- RENDERIZADO: PANTALLA DE RESULTADO ---
  if (recetaGenerada) {
    return (
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <TouchableOpacity style={styles.backButton} onPress={reiniciarEncuesta}>
          <ChevronLeft color="#588157" size={24} />
          <Text style={styles.backText}>Volver a la encuesta</Text>
        </TouchableOpacity>

        <View style={styles.recipeCard}>
          <Image source={{uri: recetaGenerada.imagenUrl}} style={styles.recipeImage} />
          
          <View style={styles.recipeContent}>
            <Text style={styles.recipeTitle}>{recetaGenerada.titulo}</Text>
            
            <View style={styles.recipeStats}>
              <View style={styles.statBadge}>
                <Clock color="#E67E22" size={16} />
                <Text style={styles.statText}>{recetaGenerada.tiempo} min</Text>
              </View>
              <View style={styles.statBadge}>
                <Flame color="#E74C3C" size={16} />
                <Text style={styles.statText}>{recetaGenerada.calorias} kcal</Text>
              </View>
            </View>

            <Text style={styles.sectionTitle}>Ingredientes:</Text>
            {recetaGenerada.ingredientes.map((ing, i) => (
              <Text key={i} style={styles.ingredientText}>• {ing}</Text>
            ))}

            <Text style={styles.sectionTitle}>Preparación:</Text>
            <Text style={styles.instructionText}>{recetaGenerada.pasos}</Text>
          </View>
        </View>

        <View style={styles.actionButtonsRow}>
          <TouchableOpacity style={styles.saveRecipeButton} onPress={handleGuardarReceta}>
            <BookOpen color="#FFFFFF" size={20} style={{ marginRight: 8 }} />
            <Text style={styles.saveRecipeText}>Guardar Receta</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.regenerateButton} onPress={generarReceta}>
            <RefreshCw color="#588157" size={20} />
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  }

  // --- RENDERIZADO: PANTALLA DE CARGA ---
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#588157" />
        <Text style={styles.loadingTitle}>La IA está cocinando...</Text>
        <Text style={styles.loadingSubtitle}>Cruzando tus respuestas con tus alergias del Perfil.</Text>
      </View>
    );
  }

  // --- RENDERIZADO: ENCUESTA RÁPIDA ---
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
      
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <Sparkles color="#F39C12" size={28} />
          <Text style={styles.title}>Chef NutrIA</Text>
        </View>
        <Text style={styles.subtitle}>Selecciona tus preferencias del momento y dejaré que la magia ocurra basándome en tu perfil.</Text>
      </View>

      <View style={styles.questionBlock}>
        <Text style={styles.questionText}>1. ¿Qué buscas preparar?</Text>
        <View style={styles.pillsContainer}>
          {opcionesComida.map((opcion) => (
            <TouchableOpacity 
              key={opcion} 
              onPress={() => setComida(opcion)}
              style={[styles.pill, comida === opcion && styles.pillSelected]}
            >
              <Text style={[styles.pillText, comida === opcion && styles.pillTextSelected]}>{opcion}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.questionBlock}>
        <Text style={styles.questionText}>2. ¿De cuánto tiempo dispones?</Text>
        <View style={styles.pillsContainer}>
          {opcionesTiempo.map((opcion) => (
            <TouchableOpacity 
              key={opcion} 
              onPress={() => setTiempo(opcion)}
              style={[styles.pill, tiempo === opcion && styles.pillSelected]}
            >
              <Text style={[styles.pillText, tiempo === opcion && styles.pillTextSelected]}>{opcion}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.questionBlock}>
        <Text style={styles.questionText}>3. ¿Qué sabor te provoca?</Text>
        <View style={styles.pillsContainer}>
          {opcionesAntojo.map((opcion) => (
            <TouchableOpacity 
              key={opcion} 
              onPress={() => setAntojo(opcion)}
              style={[styles.pill, antojo === opcion && styles.pillSelected]}
            >
              <Text style={[styles.pillText, antojo === opcion && styles.pillTextSelected]}>{opcion}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <TouchableOpacity 
        style={[styles.generateButton, (!comida || !tiempo || !antojo) && styles.generateButtonDisabled]} 
        onPress={generarReceta}
      >
        <Sparkles color="#FFFFFF" size={20} style={{ marginRight: 10 }} />
        <Text style={styles.generateButtonText}>Generar Receta Mágica</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F9F6',
    paddingHorizontal: 20,
    paddingTop: 30,
  },
  header: {
    marginBottom: 30,
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  title: {
    fontSize: 26,
    fontWeight: '900',
    color: '#2C3E50',
    marginLeft: 10,
  },
  subtitle: {
    fontSize: 15,
    color: '#7F8C8D',
    lineHeight: 22,
  },
  
  // Estilos de la Encuesta
  questionBlock: {
    marginBottom: 25,
  },
  questionText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 12,
  },
  pillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  pill: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E0E6ED',
  },
  pillSelected: {
    backgroundColor: '#588157',
    borderColor: '#588157',
  },
  pillText: {
    fontSize: 15,
    color: '#7F8C8D',
    fontWeight: '500',
  },
  pillTextSelected: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  // Botón Principal
  generateButton: {
    backgroundColor: '#2C3E50',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    borderRadius: 20,
    marginTop: 10,
    shadowColor: '#2C3E50',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
  },
  generateButtonDisabled: {
    backgroundColor: '#BDC3C7',
    shadowOpacity: 0,
    elevation: 0,
  },
  generateButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },

  // Estado de Carga
  loadingContainer: {
    flex: 1,
    backgroundColor: '#F5F9F6',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  loadingTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginTop: 20,
    marginBottom: 10,
  },
  loadingSubtitle: {
    fontSize: 15,
    color: '#7F8C8D',
    textAlign: 'center',
  },

  // Pantalla de Receta Generada
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  backText: {
    color: '#588157',
    fontSize: 16,
    fontWeight: 'bold',
  },
  recipeCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 5,
    marginBottom: 20,
  },
  recipeImage: {
    width: '100%',
    height: 200,
  },
  recipeContent: {
    padding: 20,
  },
  recipeTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 15,
  },
  recipeStats: {
    flexDirection: 'row',
    marginBottom: 25,
  },
  statBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F7F9FC',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 12,
    marginRight: 10,
  },
  statText: {
    marginLeft: 6,
    fontSize: 14,
    fontWeight: '600',
    color: '#2C3E50',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 10,
    marginTop: 10,
  },
  ingredientText: {
    fontSize: 15,
    color: '#34495E',
    marginBottom: 6,
  },
  instructionText: {
    fontSize: 15,
    color: '#34495E',
    lineHeight: 24,
    marginTop: 5,
  },
  actionButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 40,
  },
  saveRecipeButton: {
    flex: 1,
    backgroundColor: '#588157',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 15,
    marginRight: 10,
    elevation: 3,
  },
  saveRecipeText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  regenerateButton: {
    backgroundColor: '#FFFFFF',
    width: 55,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 15,
    elevation: 3,
  }
});
