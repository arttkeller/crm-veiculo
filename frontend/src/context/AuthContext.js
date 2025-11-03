import React, { createContext, useState, useContext, useEffect } from 'react';
import { authService } from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [usuario, setUsuario] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      authService.getMe()
        .then(response => {
          setUsuario(response.data.usuario);
        })
        .catch(() => {
          localStorage.removeItem('token');
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (email, senha) => {
    const response = await authService.login(email, senha);
    localStorage.setItem('token', response.data.token);
    setUsuario(response.data.usuario);
    return response.data;
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUsuario(null);
  };

  const registro = async (dados) => {
    const response = await authService.registro(dados);
    localStorage.setItem('token', response.data.token);
    setUsuario(response.data.usuario);
    return response.data;
  };

  return (
    <AuthContext.Provider value={{ usuario, login, logout, registro, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
