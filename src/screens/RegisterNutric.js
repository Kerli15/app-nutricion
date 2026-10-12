import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform, ImageBackground } from 'react-native';
import { User, Lock, Calendar, AtSign, ArrowLeft } from 'lucide-react-native';
import * as DocumentPicker from 'expo-document-picker';
import { nutricionStore } from '../store/nutricionStore';

export default function RegisterScreen({ navigation }) {
  
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [edad, setEdad] = useState('');
  const [experiencia, setExperiencia] = useState('');
  const [universidad, setUniversidad] = useState('');
  const [archivoTitulo, setArchivoTitulo] = useState(null);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  
  const [errores, setErrores] = useState({});

  
  const validarFormulario = () => {
    let nuevosErrores = {};

    
    if (!nombre) nuevosErrores.nombre = 'El nombre es obligatorio';
    if (!apellido) nuevosErrores.apellido = 'El apellido es obligatorio';

    
    const edadNum = parseInt(edad);
    if (!edad) {
      nuevosErrores.edad = 'La edad es obligatoria';
    } else if (isNaN(edadNum) || edadNum < 18) {
      nuevosErrores.edad = 'Debes ser mayor de 18 años';
    }

    
    if (!username) {
      nuevosErrores.username = 'Crea un nombre de usuario';
    } else if (username.length < 4) {
      nuevosErrores.username = 'Debe tener al menos 4 letras';
    }

    
    if (!password) {
      nuevosErrores.password = 'La contraseña es obligatoria';
    } else if (password.length < 8 || password.length > 15) {
      nuevosErrores.password = 'La contraseña debe tener entre 8 y 15 caracteres';
    }

    setErrores(nuevosErrores);

    
    return Object.keys(nuevosErrores).length === 0;
  };

  const handleRegister = () => {
    
    if (validarFormulario()) {
      
      nutricionStore.getState().addRegisteredUser({ nombre, apellido, edad, username, password });
      
      
      navigation.replace('MainTabs', { screen: 'Perfil' });
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ImageBackground 
        source={{ uri: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1000&auto=format&fit=crop' }} 
        style={styles.background}
      >
        <View style={styles.overlay}>
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
            
            <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
              <ArrowLeft color="#FFFFFF" size={28} />
            </TouchableOpacity>

            <Text style={styles.headerTitle}>Crea tu Cuenta</Text>
            <Text style={styles.headerSubtitle}>Unete a NutrIA</Text>
            <Text style={styles.headerSubtitle}>Para ejercer tu profesion</Text>

            <View style={styles.formContainer}>
              
              
              <View style={styles.inputWrapper}>
                <User color="#A3B18A" size={20} style={styles.inputIcon} />
                <TextInput 
                  style={styles.input} placeholder="Nombre" placeholderTextColor="#A3B18A"
                  value={nombre} onChangeText={setNombre}
                />
              </View>
              {errores.nombre && <Text style={styles.errorText}>{errores.nombre}</Text>}

              
              <View style={styles.inputWrapper}>
                <User color="#A3B18A" size={20} style={styles.inputIcon} />
                <TextInput 
                  style={styles.input} placeholder="Apellido" placeholderTextColor="#A3B18A"
                  value={apellido} onChangeText={setApellido}
                />
              </View>
              {errores.apellido && <Text style={styles.errorText}>{errores.apellido}</Text>}

              
              <View style={styles.inputWrapper}>
                <Calendar color="#A3B18A" size={20} style={styles.inputIcon} />
                <TextInput 
                  style={styles.input} placeholder="Edad (Mayor a 18 años)" placeholderTextColor="#A3B18A"
                  keyboardType="numeric" maxLength={3}
                  value={edad} onChangeText={setEdad}
                />
              </View>
              {errores.edad && <Text style={styles.errorText}>{errores.edad}</Text>}

              
              <View style={styles.inputWrapper}>
                <AtSign color="#A3B18A" size={20} style={styles.inputIcon} />
                <TextInput 
                  style={styles.input} placeholder="Nombre de usuario único" placeholderTextColor="#A3B18A"
                  autoCapitalize="none"
                  value={username} onChangeText={setUsername}
                />
              </View>
              {errores.username && <Text style={styles.errorText}>{errores.username}</Text>}

              
              <View style={styles.inputWrapper}>
                <Lock color="#A3B18A" size={20} style={styles.inputIcon} />
                <TextInput 
                  style={styles.input} placeholder="Contraseña (8 a 15 caracteres)" placeholderTextColor="#A3B18A"
                  secureTextEntry
                  value={password} onChangeText={setPassword}
                />
              </View>
              {errores.password && <Text style={styles.errorText}>{errores.password}</Text>}

              <TouchableOpacity style={styles.registerButton} onPress={handleRegister}>
                <Text style={styles.registerButtonText}>Completar Registro</Text>
              </TouchableOpacity>

            </View>
          </ScrollView>
        </View>
      </ImageBackground>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(88, 129, 87, 0.9)', // Verde NutrIA casi sólido para leer bien el formulario
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 25,
    paddingTop: 50,
    paddingBottom: 40,
  },
  backButton: {
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 34,
    fontWeight: '900',
    color: '#FFFFFF',
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#E8F2FB',
    marginTop: 5,
    marginBottom: 30,
  },
  formContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    padding: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 15,
    elevation: 8,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F9F6',
    borderWidth: 1,
    borderColor: '#E0E6ED',
    borderRadius: 15,
    marginBottom: 8,
    paddingHorizontal: 15,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    paddingVertical: 15,
    fontSize: 16,
    color: '#2C3E50',
  },
  errorText: {
    color: '#E74C3C',
    fontSize: 13,
    marginBottom: 12,
    marginLeft: 10,
  },
  registerButton: {
    backgroundColor: '#588157',
    paddingVertical: 16,
    borderRadius: 15,
    alignItems: 'center',
    marginTop: 15,
    shadowColor: '#588157',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 4,
  },
  registerButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  }
});
