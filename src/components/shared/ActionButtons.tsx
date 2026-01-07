import React from 'react';
import { Eye, Edit2, Trash2 } from 'lucide-react';
import { Button } from '../ui/button';

interface ActionButtonsProps {
  onView?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  showView?: boolean;
  showEdit?: boolean;
  showDelete?: boolean;
}

export function ActionButtons({
  onView,
  onEdit,
  onDelete,
  showView = true,
  showEdit = true,
  showDelete = true
}: ActionButtonsProps) {
  return (
    <div className="flex justify-end gap-1">
      {showView && onView && (
        <Button 
          variant="ghost" 
          size="icon" 
          title="Ver detalles"
          onClick={onView}
        >
          <Eye className="w-4 h-4" />
        </Button>
      )}
      {showEdit && onEdit && (
        <Button 
          variant="ghost" 
          size="icon" 
          title="Editar"
          onClick={onEdit}
        >
          <Edit2 className="w-4 h-4" />
        </Button>
      )}
      {showDelete && onDelete && (
        <Button 
          variant="ghost" 
          size="icon" 
          className="text-destructive hover:text-destructive" 
          title="Eliminar"
          onClick={onDelete}
        >
          <Trash2 className="w-4 h-4" />
        </Button>
      )}
    </div>
  );
}
