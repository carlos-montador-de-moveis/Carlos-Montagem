import React, { createContext, useContext, useState, type ReactNode } from 'react';

interface WizardContextType {
  isOpen: boolean;
  openWizard: () => void;
  closeWizard: () => void;
}

const WizardContext = createContext<WizardContextType | undefined>(undefined);

export const WizardProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);

  const openWizard = () => {
    setIsOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeWizard = () => {
    setIsOpen(false);
    document.body.style.overflow = 'unset';
  };

  return (
    <WizardContext.Provider value={{ isOpen, openWizard, closeWizard }}>
      {children}
    </WizardContext.Provider>
  );
};

export const useWizard = () => {
  const context = useContext(WizardContext);
  if (context === undefined) {
    throw new Error('useWizard must be used within a WizardProvider');
  }
  return context;
};
