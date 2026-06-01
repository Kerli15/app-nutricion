import React from 'react';
import { Image, Text, View, TouchableOpacity } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Home, Sparkles, User, Settings } from 'lucide-react-native';

// --- NUEVAS PANTALLAS DE AUTENTICACIÓN ---
import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import AdminScreen from './src/screens/AdminScreen';

// --- TUS PANTALLAS ACTUALES ---
import DashboardScreen from './src/screens/DashboardScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import RecipeAIScreen from './src/screens/RecipeAIScreen'; // (Por crear/editar)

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

// 1. EL NAVEGADOR DE PESTAÑAS (La App Principal una vez dentro)
function MainTabs() {
  return (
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
            onPress={() => console.log('Abrir panel de configuración')}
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
      {/* Pestaña de IA Comentada hasta que la diseñemos
      <Tab.Screen 
        name="Generar IA" 
        component={RecipeAIScreen} 
        options={{ tabBarIcon: ({ color, size }) => <Sparkles color={color} size={size} /> }}
      />*/}
      <Tab.Screen 
        name="Perfil" 
        component={ProfileScreen} 
        options={{ tabBarIcon: ({ color, size }) => <User color={color} size={size} /> }}
      />
    </Tab.Navigator>
  );
}

// 2. EL NAVEGADOR EN PILA (Controla el flujo de Autenticación)
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Login"
        screenOptions={{ headerShown: false }} // Ocultamos la barra superior fea por defecto
      >
        {/* Pantallas de Entrada */}
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Registro" component={RegisterScreen} />
        
        {/* Pantalla de Administrador Exclusiva */}
        <Stack.Screen name="AdminDashboard" component={AdminScreen} />
        
        {/* La Aplicación Principal (Tus Pestañas) */}
        <Stack.Screen name="MainTabs" component={MainTabs} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}