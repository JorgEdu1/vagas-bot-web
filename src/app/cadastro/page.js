'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { usuarioService } from '@/services/usuarioService';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Link from 'next/link';

export default function CadastroPage() {
  const [formData, setFormData] = useState({
    username: '',
    senha: '',
    num_whatsapp: '',
    keywords: [],
    senioridades: [],
    receber_msg: true
  });
  
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState('');
  const router = useRouter();

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleCadastro = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErro('');

    try {
      await usuarioService.cadastrar(formData);
      router.push('/login');
    } catch (err) {
      setErro(typeof err === 'string' ? err : "Erro ao cadastrar. Verifique os dados.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-8">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold">Criar Conta</CardTitle>
          <CardDescription>
            Preencha os dados para começar a receber vagas no WhatsApp
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleCadastro}>
          <CardContent className="space-y-4">
            {erro && (
              <div className="bg-destructive/15 p-3 rounded-md text-destructive text-sm font-medium">
                {erro}
              </div>
            )}
            
            <div className="space-y-2">
              <Label htmlFor="username">Usuário</Label>
              <Input 
                id="username" 
                placeholder="Ex: jorge_qa" 
                onChange={handleChange}
                required 
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="num_whatsapp">WhatsApp (com DDD)</Label>
              <Input 
                id="num_whatsapp" 
                placeholder="Ex: 88999999999" 
                onChange={handleChange}
                required 
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="senha">Senha</Label>
              <Input 
                id="senha" 
                type="password" 
                onChange={handleChange}
                required 
              />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col space-y-4">
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Criando conta..." : "Finalizar Cadastro"}
            </Button>
            <p className="text-sm text-center text-muted-foreground">
              Já tem uma conta?{" "}
              <Link href="/login" className="text-primary hover:underline font-medium">
                Fazer Login
              </Link>
            </p>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}