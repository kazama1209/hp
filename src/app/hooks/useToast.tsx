'use client';
import { useState } from 'react';
import { Toast } from '@/app/components/ui/Toast';

export const useToast = () => {
  const [toast, setToast] = useState<{ message: string; type?: 'success' | 'error' } | null>(null);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const ToastContainer = toast ? <Toast message={toast.message} type={toast.type} /> : null;

  return { showToast, ToastContainer };
};
