import React from 'react';
import { Plus } from 'lucide-react';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';

interface EntityDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  entityName: string;
  onSave: () => void;
  triggerLabel?: string;
  triggerIcon?: React.ReactNode;
  triggerClassName?: string;
  saveLabel?: string;
  children: React.ReactNode;
  maxWidth?: string;
  showTrigger?: boolean;
}

export function EntityDialog({
  open,
  onOpenChange,
  title,
  description,
  entityName,
  onSave,
  triggerLabel,
  triggerIcon = <Plus className="w-5 h-5" />,
  triggerClassName = '',
  saveLabel,
  children,
  maxWidth = 'max-w-2xl',
  showTrigger = true
}: EntityDialogProps) {
  const handleSave = () => {
    onSave();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {showTrigger && (
        <DialogTrigger asChild>
          <Button size="lg" className={`gap-2 ${triggerClassName}`}>
            {triggerIcon}
            {triggerLabel || `Nuevo ${entityName}`}
          </Button>
        </DialogTrigger>
      )}
      <DialogContent className={maxWidth}>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          {children}
        </div>
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancelar
          </Button>
          <Button onClick={handleSave}>
            {saveLabel || `Guardar ${entityName}`}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
