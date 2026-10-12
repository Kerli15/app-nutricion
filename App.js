import React, { useState } from 'react';
import { Image, Text, View, TouchableOpacity, Modal, StyleSheet } from 'react-native';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Home, Sparkles, User, Settings, X, LogOut, Moon, Edit, HelpCircle } from 'lucide-react-native';


import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import RegisterNutric from './src/screens/RegisterNutric';
import AdminScreen from './src/screens/AdminScreen';


import DashboardScreen from './src/screens/DashboardScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import RecipeAIScreen from './src/screens/RecipeAIScreen';
import Asesoria from './src/screens/Asesoria';
import { nutricionStore } from './src/store/nutricionStore';

// Enrutadores
const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Componente personalizado para el encabezado superior
function HeaderLogo() {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 10 }}>
      <Image 
        source={require('./assets/logo-nutriasinfondo.png')} 
        style={{ width: 58, height: 40, marginRight: 8 }} 
      />
      <Text style={{ fontSize: 22, fontWeight: 'bold', color: '#588157' }}>NutrIA</Text>
    </View>
  );
}

// NAVEGADOR DE PESTAÑAS
function MainTabs() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const navigation = useNavigation();

  return (
    <View style={{ flex: 1 }}>
      <Tab.Navigator
        initialRouteName="Principal"
        screenOptions={{
          tabBarStyle: {
            backgroundColor: '#588157',
            borderTopWidth: 0,
            elevation: 10,
            height: 60,
            paddingBottom: 10,
            paddingTop: 5,
          },
          tabBarActiveTintColor: '#FFFFFF',
          tabBarInactiveTintColor: '#A3B18A',
          headerTitle: () => <HeaderLogo />,
          headerStyle: {
            backgroundColor: '#F7F9FC',
            elevation: 10,
            shadowOpacity: 10, 
          },
          headerRight: () => (
            <TouchableOpacity 
              onPress={() => setIsDrawerOpen(true)}
              style={{ marginRight: 22 }}
            >
                <Settings color="#234e23" size={27} />
            </TouchableOpacity>
          )
        }}
      >
        <Tab.Screen 
          name="Principal" 
          component={DashboardScreen} 
          options={{ tabBarIcon: ({ color, size }) => <Home color={color} size={size} /> }}
        />
        <Tab.Screen 
          name="Chef IA" 
          component={RecipeAIScreen} 
          options={{ tabBarIcon: ({ color, size }) => <Sparkles color={color} size={size} /> }}
        />
        <Tab.Screen 
          name="Perfil" 
          component={ProfileScreen} 
          options={{ tabBarIcon: ({ color, size }) => <User color={color} size={size} /> }}
        />
        <Tab.Screen 
          name="Asesoria" 
          component={Asesoria} 
          options={{ tabBarIcon: ({ color, size }) => <User color={color} size={size} /> }}
        />
      </Tab.Navigator>

      {/* MENÚ LATERAL DE CONFIGURACIÓN (DRAWER SIMULADO) --- */}
      <Modal
        visible={isDrawerOpen}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setIsDrawerOpen(false)}
      >
        <View style={styles.drawerOverlay}>
          {/* Área oscura para cerrar el menú al tocar fuera */}
          <TouchableOpacity style={styles.drawerCloseArea} onPress={() => setIsDrawerOpen(false)} />
          
          {/* Contenido del Menú Lateral */}
          <View style={styles.drawerContent}>
            <View style={styles.drawerHeader}>
              <Text style={styles.drawerTitle}>Configuración</Text>
              <TouchableOpacity onPress={() => setIsDrawerOpen(false)}>
                <X color="#95A5A6" size={24} />
              </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.drawerItem}>
              <Edit color="#588157" size={22} style={styles.drawerIcon} />
              <Text style={styles.drawerItemText}>Editar Información</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.drawerItem}>
              <Moon color="#588157" size={22} style={styles.drawerIcon} />
              <Text style={styles.drawerItemText}>Modo Oscuro</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.drawerItem}>
              <HelpCircle color="#588157" size={22} style={styles.drawerIcon} />
              <Text style={styles.drawerItemText}>Ayuda y Soporte</Text>
            </TouchableOpacity>

            <View style={{ flex: 1 }} />

            <TouchableOpacity 
              style={styles.logoutDrawerButton}
              onPress={() => {
                setIsDrawerOpen(false);
                nutricionStore.getState().resetSession();
                navigation.replace('Login'); // Cierra sesión enviando al Login
              }}
            >
              <LogOut color="#E74C3C" size={22} style={styles.drawerIcon} />
              <Text style={styles.logoutDrawerText}>Cerrar Sesión</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

// NAVEGADOR
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Login"
        screenOptions={{ headerShown: false }} 
      >
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Registro" component={RegisterScreen} />
        <Stack.Screen name="Nutric" component={RegisterNutric} />
        <Stack.Screen name="AdminDashboard" component={AdminScreen} />
        <Stack.Screen name="MainTabs" component={MainTabs} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// ESTILOS DEL MENÚ LATERAl
const styles = StyleSheet.create({
  drawerOverlay: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  drawerCloseArea: {
    flex: 1, 
  },
  drawerContent: {
    width: '75%', 
    backgroundColor: '#FFFFFF',
    height: '100%',
    padding: 25,
    shadowColor: '#000',
    shadowOffset: { width: -5, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 15,
  },
  drawerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
    marginTop: 20,
  },
  drawerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2C3E50',
  },
  drawerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F9F6',
  },
  drawerIcon: {
    marginRight: 15,
  },
  drawerItemText: {
    fontSize: 16,
    color: '#34495E',
    fontWeight: '600',
  },
  logoutDrawerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    marginBottom: 10,
  },
  logoutDrawerText: {
    fontSize: 16,
    color: '#E74C3C',
    fontWeight: 'bold',
  }
});