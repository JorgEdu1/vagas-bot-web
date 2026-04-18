'use client';

import { useState } from 'react';
import { Pencil, Check, X, Loader2 } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function EditableField({ label, value, onSave, type = "text" }) {
  const [isEditing, setIsEditing] = useState(false);
  const [currentValue, setCurrentValue] = useState(value);
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    setLoading(true);
    try {
      await onSave(currentValue);
      setIsEditing(false);
    } catch (error) {
      console.error("Erro ao salvar campo:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setCurrentValue(value);
    setIsEditing(false);
  };

  return (
    <div className="flex flex-col space-y-2 py-4 border-b last:border-0">
      <label className="text-sm font-medium text-muted-foreground">{label}</label>
      
      <div className="flex items-center justify-between gap-4">
        {isEditing ? (
          <>
            <Input
              type={type}
              value={currentValue}
              onChange={(e) => setCurrentValue(e.target.value)}
              className="flex-1"
              autoFocus
              disabled={loading}
            />
            <div className="flex items-center gap-1">
              <Button 
                size="icon" 
                variant="ghost" 
                onClick={handleSave}
                className="text-green-600 hover:text-green-700 hover:bg-green-50"
                disabled={loading}
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-5 w-5" />}
              </Button>
              <Button 
                size="icon" 
                variant="ghost" 
                onClick={handleCancel}
                className="text-destructive hover:bg-destructive/10"
                disabled={loading}
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
          </>
        ) : (
          <>
            <span className="text-lg font-semibold text-slate-700">
              {Array.isArray(value) ? value.join(", ") : (value || "Não informado")}
            </span>
            <Button 
              size="icon" 
              variant="ghost" 
              onClick={() => setIsEditing(true)}
              className="text-slate-400 hover:text-primary"
            >
              <Pencil className="h-4 w-4" />
            </Button>
          </>
        )}
      </div>
    </div>
  );
}