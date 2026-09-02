import { createContext, useContext, useState, type ReactNode } from 'react';
import { MOCK_DEMO_USER } from '../data/mockData';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  city?: string;
  zipCode?: string;
  country?: string;
}

interface AuthState {
  token: string | null;
  user: UserProfile | null;
}

interface AuthContextType extends AuthState {
  login: (email: string, password?: string) => boolean;
  loginAsDemo: () => void;
  register: (name: string, email: string, password?: string) => boolean;
  logout: () => void;
  updateProfile: (profile: Partial<UserProfile>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [authState, setAuthState] = useState<AuthState>(() => {
    try {
      const savedUser = localStorage.getItem('aura_user');
      const savedToken = localStorage.getItem('aura_token');
      if (savedUser && savedToken) {
        return {
          token: savedToken,
          user: JSON.parse(savedUser),
        };
      }
    } catch {}
    return { token: null, user: null };
  });

  const loginAsDemo = () => {
    const demoToken = 'mock-jwt-token-demo-vip';
    localStorage.setItem('aura_token', demoToken);
    localStorage.setItem('aura_user', JSON.stringify(MOCK_DEMO_USER));
    setAuthState({ token: demoToken, user: MOCK_DEMO_USER });
  };

  const login = (email: string, _password?: string): boolean => {
    let matchedUser: UserProfile = {
      id: `usr-${Date.now()}`,
      name: email.split('@')[0].replace('.', ' ').replace(/^\w/, c => c.toUpperCase()),
      email,
      address: '450 luxury boutique avenue',
      city: 'New York',
      zipCode: '10001',
      country: 'United States'
    };

    try {
      const savedUsersStr = localStorage.getItem('aura_registered_users');
      if (savedUsersStr) {
        const users = JSON.parse(savedUsersStr);
        const existing = users.find((u: any) => u.email.toLowerCase() === email.toLowerCase());
        if (existing) {
          matchedUser = existing;
        }
      }
    } catch {}

    const token = `mock-jwt-token-${Date.now()}`;
    localStorage.setItem('aura_token', token);
    localStorage.setItem('aura_user', JSON.stringify(matchedUser));
    setAuthState({ token, user: matchedUser });
    return true;
  };

  const register = (name: string, email: string, _password?: string): boolean => {
    const newUser: UserProfile = {
      id: `usr-${Date.now()}`,
      name,
      email,
      country: 'United States'
    };

    try {
      const savedUsersStr = localStorage.getItem('aura_registered_users');
      const users = savedUsersStr ? JSON.parse(savedUsersStr) : [];
      users.push(newUser);
      localStorage.setItem('aura_registered_users', JSON.stringify(users));
    } catch {}

    const token = `mock-jwt-token-${Date.now()}`;
    localStorage.setItem('aura_token', token);
    localStorage.setItem('aura_user', JSON.stringify(newUser));
    setAuthState({ token, user: newUser });
    return true;
  };

  const logout = () => {
    localStorage.removeItem('aura_token');
    localStorage.removeItem('aura_user');
    setAuthState({ token: null, user: null });
  };

  const updateProfile = (updatedFields: Partial<UserProfile>) => {
    if (!authState.user) return;
    const updatedUser = { ...authState.user, ...updatedFields };
    localStorage.setItem('aura_user', JSON.stringify(updatedUser));
    setAuthState(prev => ({ ...prev, user: updatedUser }));
  };

  return (
    <AuthContext.Provider value={{ ...authState, login, loginAsDemo, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
