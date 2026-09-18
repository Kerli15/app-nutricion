import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const nutricionStore = create(
  persist(
    (set, get) => ({
      // --- USUARIOS REGISTRADOS ---
      registeredUsers: [],

      addRegisteredUser: (newUser) => set((state) => ({
        registeredUsers: [...state.registeredUsers, { 
          ...newUser, 
          id: Date.now().toString(), 
          daysInactive: 0, 
          lastSeen: 'Hoy' 
        }]
      })),

      deleteRegisteredUser: (userId) => set((state) => ({
        registeredUsers: state.registeredUsers.filter(user => user.id !== userId)
      })),

      // --- RECETAS GUARDADAS ---
      savedRecipes: [],

      saveRecipe: (recipe) => set((state) => {
        // Evitamos guardar duplicados usando el título
        const exists = state.savedRecipes.find(r => r.titulo === recipe.titulo);
        if (exists) return state;
        return { savedRecipes: [...state.savedRecipes, recipe] };
      }),

      // --- PERFIL DEL USUARIO ACTUAL LOGUEADO ---
      userProfile: {
        peso: '',
        altura: '',
        alergias: '',
        pocoTiempo: true,
      },
      
      // Estado para el agua
      agua: {
        vasosTomados: 0,
        ultimoRegistro: null,
      },

      // Limpiar sesión al desloguearse
      resetSession: () => set({
        userProfile: { peso: '', altura: '', alergias: '', pocoTiempo: true },
        agua: { vasosTomados: 0, ultimoRegistro: null },
        savedRecipes: []
      }),
      
      updateProfile: (newData) => set((state) => ({
        userProfile: { ...state.userProfile, ...newData }
      })),

      checkResetAgua: () => {
        const estado = get();
        if (estado.agua.ultimoRegistro) {
          const ahora = Date.now();
          const horasPasadas = (ahora - estado.agua.ultimoRegistro) / (1000 * 60 * 60);
          
          if (horasPasadas >= 24) {
            set({ agua: { vasosTomados: 0, ultimoRegistro: null } });
          }
        }
      },

      toggleVasoAgua: (index) => {
        set((state) => {
          let nuevosVasos = index + 1;
          if (index === state.agua.vasosTomados - 1) {
            nuevosVasos = index;
          }
          return {
            agua: {
              vasosTomados: nuevosVasos,
              ultimoRegistro: Date.now(), 
            }
          };
        });
      }
    }),
    {
      name: 'nutria-storage', // Clave bajo la que se guardará en AsyncStorage
      storage: createJSONStorage(() => AsyncStorage), // Define que use AsyncStorage en React Native
    }
  )
);