import { create } from 'zustand';

export const nutricionStore = create((set) => ({
  // Estado inicial del perfil
  userProfile: {
    peso: '',
    altura: '',
    alergias: '',
    pocoTiempo: true,
  },
  
  // Acción para actualizar el perfil
  updateProfile: (newData) => set((state) => ({
    userProfile: { ...state.userProfile, ...newData }
  })),


}));