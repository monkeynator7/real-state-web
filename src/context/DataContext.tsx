'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Property, User } from '@/types';
import { initialProperties, siteConfig as defaultSiteConfig } from '@/data/mockData';

interface DataContextType {
  properties: Property[];
  setProperties: React.Dispatch<React.SetStateAction<Property[]>>;
  addProperty: (property: Omit<Property, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateProperty: (id: string, property: Partial<Property>) => void;
  deleteProperty: (id: string) => void;
  user: User | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
  siteConfig: typeof defaultSiteConfig;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
  const [properties, setProperties] = useState<Property[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  // Load data from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedProperties = localStorage.getItem('properties');
      const savedUser = localStorage.getItem('user');
      
      if (savedProperties) {
        setProperties(JSON.parse(savedProperties));
      } else {
        setProperties(initialProperties);
        localStorage.setItem('properties', JSON.stringify(initialProperties));
      }
      
      if (savedUser) {
        const parsedUser = JSON.parse(savedUser);
        setUser(parsedUser);
        setIsAuthenticated(true);
      }
      
      setIsInitialized(true);
    }
  }, []);

  // Save properties to localStorage whenever they change
  useEffect(() => {
    if (isInitialized && typeof window !== 'undefined') {
      localStorage.setItem('properties', JSON.stringify(properties));
    }
  }, [properties, isInitialized]);

  const addProperty = (propertyData: Omit<Property, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newProperty: Property = {
      ...propertyData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setProperties((prev) => [...prev, newProperty]);
  };

  const updateProperty = (id: string, propertyData: Partial<Property>) => {
    setProperties((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, ...propertyData, updatedAt: new Date().toISOString() }
          : p
      )
    );
  };

  const deleteProperty = (id: string) => {
    setProperties((prev) => prev.filter((p) => p.id !== id));
  };

  const login = (email: string, password: string): boolean => {
    // Mock authentication - in production, this would call an API
    if (email === 'admin@example.com' && password === 'admin123') {
      const mockUser: User = {
        id: '1',
        email: 'admin@example.com',
        name: 'Admin User',
        role: 'admin',
      };
      setUser(mockUser);
      setIsAuthenticated(true);
      localStorage.setItem('user', JSON.stringify(mockUser));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('user');
  };

  return (
    <DataContext.Provider
      value={{
        properties,
        setProperties,
        addProperty,
        updateProperty,
        deleteProperty,
        user,
        login,
        logout,
        isAuthenticated,
        siteConfig: defaultSiteConfig,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
