'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { LogOut } from 'lucide-react';
import { usuarioService } from '@/services/usuarioService';
import { storageService } from '@/services/storageService';
import EditableField from '@/components/EditableField';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

export default function PerfilPage() {
  const [user, setUser] = useState(null);
  const [novaSenha, setNovaSenha] = useState("");
  const [senhaLoading, setSenhaLoading] = useState(false);
  const [senhaDialogOpen, setSenhaDialogOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const loadUser = async () => {
      try {
        const data = await usuarioService.getPerfil();
        setUser(data);
      } catch (err) {
        router.push('/login');
      }
    };
    loadUser();
  }, [router]);

  const updateField = async (fieldName, newValue) => {
    try {
      const updatedUser = await usuarioService.atualizarPerfil({ [fieldName]: newValue });
      setUser(updatedUser);
      toast.success("Perfil atualizado!");
    } catch (err) {
      toast.error("Erro ao atualizar campo.");
    }
  };

  const handleUpdatePassword = async () => {
    if (!novaSenha) return;
    setSenhaLoading(true);
    try {
      await usuarioService.atualizarPerfil({ senha: novaSenha });
      toast.success("Senha alterada com sucesso!");
      setSenhaDialogOpen(false);
      setNovaSenha("");
    } catch (err) {
      toast.error("Erro ao alterar senha.");
    } finally {
      setSenhaLoading(false);
    }
  };

  const handleDeleteAccount = async () => {
    try {
      await usuarioService.deletarConta();
      storageService.removeToken();
      toast.success("Conta excluída.");
      router.push('/login');
    } catch (err) {
      toast.error("Erro ao deletar conta.");
    }
  };

  const handleLogout = () => {
    storageService.removeToken();
    toast.success("Sessão encerrada");
    router.push('/login');
  };

  if (!user) return <div className="flex h-screen items-center justify-center">Carregando...</div>;

  return (
    <div className="max-w-2xl mx-auto py-10 px-4 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-slate-800">Meu Perfil</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-200">
            <div className="space-y-0.5">
              <Label className="text-base font-semibold">Receber Vagas no WhatsApp</Label>
              <p className="text-sm text-muted-foreground">
                Ative para permitir que o robô envie alertas para você.
              </p>
            </div>
            <Switch 
              checked={user.receber_msg}
              onCheckedChange={(checked) => updateField('receber_msg', checked)}
            />
          </div>

          <div className="divide-y border-t border-slate-100">
            <EditableField 
              label="WhatsApp" 
              value={user.num_whatsapp} 
              onSave={(val) => updateField('num_whatsapp', val)} 
            />
            <EditableField 
              label="Keywords (separadas por vírgula)" 
              value={user.keywords} 
              onSave={(val) => {
                const arr = val.split(',').map(s => s.trim()).filter(s => s !== "");
                updateField('keywords', arr);
              }} 
            />
            <EditableField 
              label="Senioridades (separadas por vírgula)" 
              value={user.senioridades} 
              onSave={(val) => {
                const arr = val.split(',').map(s => s.trim()).filter(s => s !== "");
                updateField('senioridades', arr);
              }} 
            />
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
        
        <Button 
          variant="outline" 
          onClick={handleLogout}
          className="w-full border-slate-200 text-slate-600 hover:bg-slate-100"
        >
          <LogOut className="mr-2 h-4 w-4" />
          Sair
        </Button>

        <Dialog open={senhaDialogOpen} onOpenChange={setSenhaDialogOpen}>
          <DialogTrigger asChild>
            <Button variant="outline" className="w-full">
              Alterar Senha
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Alterar Senha</DialogTitle>
              <DialogDescription>
                Digite sua nova senha de acesso abaixo.
              </DialogDescription>
            </DialogHeader>
            <div className="py-4">
              <Input 
                type="password" 
                placeholder="Sua nova senha" 
                value={novaSenha}
                onChange={(e) => setNovaSenha(e.target.value)}
              />
            </div>
            <DialogFooter>
              <Button variant="ghost" onClick={() => setSenhaDialogOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={handleUpdatePassword} disabled={senhaLoading}>
                {senhaLoading ? "Salvando..." : "Confirmar Nova Senha"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="destructive" className="w-full">
              Apagar Conta
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Você tem certeza absoluta?</AlertDialogTitle>
              <AlertDialogDescription>
                Esta ação não pode ser desfeita. Isso excluirá permanentemente seu perfil
                de nossa base de dados.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancelar</AlertDialogCancel>
              <AlertDialogAction 
                onClick={handleDeleteAccount} 
                className="bg-destructive hover:bg-destructive/90 text-white"
              >
                Sim, excluir conta
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}