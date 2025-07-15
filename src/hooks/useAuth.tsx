import React from 'react';
import { useAuth as useAuthContext } from '@/contexts/AuthContext';

export const useAuth = () => {
  return useAuthContext();
};