import api from '../lib/api';
import { storageService } from './storageService';

export const usuarioService = {
    login: async (username, senha) => {
        try {
        const response = await api.post('/usuarios/login', { username, senha });
        const { access_token } = response.data;
        
        storageService.saveToken(access_token);
        
        return response.data;
        } catch (error) {
        throw error.response?.data?.detail || "Erro ao realizar login";
        }
    },

    cadastrar: async (dados) => {
        try {
            const response = await api.post('/usuarios/', dados);
            return response.data;
        } catch (error) {
            throw error.response?.data?.detail || "Erro ao criar conta";
        }
    },

    getPerfil: async () => {
        const response = await api.get('/usuarios/me');
        return response.data;
    },

    atualizarPerfil: async (dados) => {
        const response = await api.patch('/usuarios/me', dados);
        return response.data;
    },

    deletarConta: async () => {
        const response = await api.delete('/usuarios/me');
        return response.data;
    }
};