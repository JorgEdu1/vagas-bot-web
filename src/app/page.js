'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { storageService } from '@/services/storageService';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const token = storageService.getToken();
    
    if (token) {
      router.push('/perfil');
    } else {
      router.push('/login');
    }
  }, [router]);

  return (
    <div className="flex h-screen items-center justify-center">
      <p className="text-muted-foreground animate-pulse">Carregando sistema...</p>
    </div>
  );
}