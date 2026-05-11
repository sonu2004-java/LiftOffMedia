'use client';

import React from 'react';

interface AdminControlsProps {
  onEdit: () => void;
  onDelete: () => void;
  confirmDelete: boolean;
  onConfirmDelete: () => void;
  onCancelDelete: () => void;
}

const AdminControls: React.FC<AdminControlsProps> = ({
  onEdit,
  onDelete,
  confirmDelete,
  onConfirmDelete,
  onCancelDelete,
}) => {
  if (confirmDelete) {
    return (
      <div className="mt-4 p-3 border border-red-700/40 bg-red-900/10">
        <p className="text-[11px] text-red-400 font-bold mb-3">Delete this video?</p>
        <div className="flex gap-2">
          <button
            onClick={onConfirmDelete}
            className="flex-1 bg-red-700 text-white text-[10px] font-bold uppercase tracking-[0.2em] py-2 hover:bg-red-600 transition-colors"
          >
            Delete
          </button>
          <button
            onClick={onCancelDelete}
            className="flex-1 border border-border text-muted-foreground text-[10px] font-bold uppercase tracking-[0.2em] py-2 hover:text-foreground transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-4 flex gap-2 pt-4 border-t border-border">
      <button
        onClick={onEdit}
        className="flex-1 border border-border text-foreground text-[10px] font-bold uppercase tracking-[0.2em] py-2 hover:border-foreground/50 transition-colors"
      >
        ✎ Edit
      </button>
      <button
        onClick={onDelete}
        className="flex-1 border border-red-700/40 text-red-400 text-[10px] font-bold uppercase tracking-[0.2em] py-2 hover:bg-red-900/20 transition-colors"
      >
        ✕ Delete
      </button>
    </div>
  );
};

export default AdminControls;