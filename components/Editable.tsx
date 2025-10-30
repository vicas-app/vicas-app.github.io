import React from 'react';
import { useEditMode } from '../contexts/EditModeContext';

interface EditableProps {
  children: React.ReactNode;
  name: string;
}

const Editable: React.FC<EditableProps> = ({ children, name }) => {
  const { isEditMode } = useEditMode();

  if (!isEditMode) {
    return <>{children}</>;
  }

  return (
    <div
      className="relative border-2 border-dashed border-primary/50 rounded-lg p-2 my-1 transition-all group"
      aria-label={`Editable area: ${name}`}
    >
      <span className="absolute -top-2.5 left-2 bg-surface dark:bg-dark_background px-1 text-xs text-primary font-semibold z-10">
        {name}
      </span>
      {children}
    </div>
  );
};

export default Editable;
