import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ImageBackground, Image, KeyboardAvoidingView, Platform } from 'react-native';
import { LogIn, User } from 'lucide-react-native';

export default function LoginScreen({ navigation }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleLogin = () => {
    // Limpiamos mensajes de error previos
    setErrorMsg('');

    // Validación básica de campos vacíos
    if (!username || !password) {
      setErrorMsg('Por favor, ingresa tu usuario y contraseña.');
      return;
    }

    // Validación de Administrador (hardcodeado como solicitaste)
    if (username.trim().toLowerCase() === 'admin' && password.trim() === 'admin1234') {
      // Navegamos al panel de administrador
      navigation.navigate('AdminDashboard');
      return;
    }

    // Lógica para usuarios normales
    // Aquí a futuro se validaría con la base de datos.
    // Por ahora, asumimos que el login es exitoso y lo enviamos a su Perfil.
    // "Que a los usuarios los lleve directamente al perfil"
    navigation.replace('MainTabs', { screen: 'Perfil' }); 
  };

  return (
    <KeyboardAvoidingView 
      style={{ flex: 1 }} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
        <View style={styles.overlay}>
          
          <View style={styles.logoContainer}>
            {/* Aquí usamos tu logo de la nutria. Asegúrate de que la ruta coincida con el logo en tu carpeta assets */}
            <Image 
              source={require('../../assets/logo-nutriasinfondo.png')} 
              style={styles.logo} 
              resizeMode="contain"
            />
            <Text style={styles.appName}>NutrIA</Text>
            <Text style={styles.subtitle}>Tu asistente inteligente de nutrición</Text>
          </View>

          <View style={styles.formContainer}>
            <Text style={styles.formTitle}>Iniciar Sesión</Text>

            {errorMsg ? <Text style={styles.errorText}>{errorMsg}</Text> : null}

            <View style={styles.inputWrapper}>
              <User color="#A3B18A" size={20} style={styles.inputIcon} />
              <TextInput 
                style={styles.input} 
                placeholder="Nombre de usuario" 
                placeholderTextColor="#A3B18A"
                value={username}
                onChangeText={setUsername}
                autoCapitalize="none"
              />
            </View>

            <View style={styles.inputWrapper}>
              <LogIn color="#A3B18A" size={20} style={styles.inputIcon} />
              <TextInput 
                style={styles.input} 
                placeholder="Contraseña" 
                placeholderTextColor="#A3B18A"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
              />
            </View>

            <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
              <Text style={styles.loginButtonText}>Entrar</Text>
            </TouchableOpacity>

            <View style={styles.registerContainer}>
              <Text style={styles.registerText}>¿No tienes cuenta? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Registro')}>
                <Text style={styles.registerLink}>Regístrate aquí</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.registerContainer}>
              <Text style={styles.registerText}>Forma parte de nuestro equipo: </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Nutric')}>
                <Text style={styles.registerLink}>Regístrate aquí</Text>
              </TouchableOpacity>
            </View>
          </View>

        </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: 'center',
  },
  overlay: {
    flex: 1,
    backgroundColor: '#d8f7d7',
    justifyContent: 'center',
    paddingHorizontal: 25,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logo: {
    width: 180,
    height: 130,
    marginBottom: 10,
  },
  appName: {
    fontFamily: '',
    fontSize: 50,
    fontWeight: '900',
    color: '#588157',
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: 16,
    color: '#588157',
    marginTop: 5,
    fontWeight: '500',
  },
  formContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    padding: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 15,
    elevation: 10,
  },
  formTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 20,
    textAlign: 'center',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F9F6',
    borderWidth: 1,
    borderColor: '#E0E6ED',
    borderRadius: 15,
    marginBottom: 15,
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
  loginButton: {
    backgroundColor: '#588157',
    paddingVertical: 16,
    borderRadius: 15,
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#588157',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 4,
  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  registerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },
  registerText: {
    color: '#7F8C8D',
    fontSize: 15,
  },
  registerLink: {
    color: '#588157',
    fontSize: 15,
    fontWeight: 'bold',
  },
  errorText: {
    color: '#E74C3C',
    textAlign: 'center',
    marginBottom: 15,
    fontSize: 14,
  },
  adminHint: {
    textAlign: 'center',
    marginTop: 15,
    color: '#BDC3C7',
    fontSize: 12,
  }
});
