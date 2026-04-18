'use client';

import { useEffect, useState } from 'react';
import { usuarioService } from '@/services/usuarioService';
import EditableField from '@/components/EditableField';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function PerfilPage() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loadUser = async () => {
      const data = await usuarioService.getPerfil();
      setUser(data);
    };
    loadUser();
  }, []);

  const updateField = async (fieldName, newValue) => {
    // Se o campo for keywords ou senioridades, transforma string em array
    let valueToSend = newValue;
    if (fieldName === 'keywords' || fieldName === 'senioridades') {
      valueToSend = newValue.split(',').map(s => s.trim());
    }

    const updatedUser = await usuarioService.atualizarPerfil({ [fieldName]: valueToSend });
    setUser(updatedUser);
  };

  if (!user) return <div className="flex h-screen items-center justify-center">Carregando...</div>;

  return (
    <div className="max-w-2xl mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Configurações do Perfil</CardTitle>
        </CardHeader>
        <CardContent className="divide-y">
          <EditableField 
            label="WhatsApp" 
            value={user.num_whatsapp} 
            onSave={(val) => updateField('num_whatsapp', val)} 
          />
          <EditableField 
            label="Keywords (separadas por vírgula)" 
            value={user.keywords} 
            onSave={(val) => updateField('keywords', val)} 
          />
          <EditableField 
            label="Senioridades (separadas por vírgula)" 
            value={user.senioridades} 
            onSave={(val) => updateField('senioridades', val)} 
          />
        </CardContent>
      </Card>
      
      {/* Botão de excluir conta viria aqui embaixo */}
    </div>
  );
}