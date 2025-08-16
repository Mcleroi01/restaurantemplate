import React, { ReactNode } from 'react';

interface TornPaperProps {
  children: ReactNode;
  className?: string;
}

const TornPaper: React.FC<TornPaperProps> = ({ children, className = '' }) => {
  return (
    <div className={`relative my-12 ${className}`}>
      {/* Tache d'encre décorative */}
      <div className="absolute -top-8 -right-8 w-64 h-64 bg-amber-100 rounded-full opacity-20 blur-3xl -z-10" />
      
      {/* Conteneur principal avec effet de papier */}
      <div className="relative bg-amber-50 p-8 md:p-12 shadow-lg border border-amber-100">
        {/* Bordure supérieure déchirée */}
        <div className="absolute -top-4 left-0 right-0 h-8 bg-repeat-x" 
             style={{
               backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'20\' height=\'20\' viewBox=\'0 0 20 20\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M0 0h20v20H0z\' fill=\'%23f5f2e9\'/%3E%3Cpath d=\'M0 10c5.523 0 10-4.477 10-10h10v20H0V10z\' fill=\'%23c5a47e\' fill-opacity=\'0.2\'/%3E%3C/svg%3E")',
               backgroundSize: '20px 20px'
             }} />
        
        {/* Contenu */}
        <div className="relative z-10">
          {children}
        </div>
        
        {/* Bordure inférieure déchirée */}
        <div className="absolute -bottom-4 left-0 right-0 h-8 bg-repeat-x transform rotate-180" 
             style={{
               backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'20\' height=\'20\' viewBox=\'0 0 20 20\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M0 0h20v20H0z\' fill=\'%23f5f2e9\'/%3E%3Cpath d=\'M0 10c5.523 0 10-4.477 10-10h10v20H0V10z\' fill=\'%23c5a47e\' fill-opacity=\'0.2\'/%3E%3C/svg%3E")',
               backgroundSize: '20px 20px'
             }} />
      </div>
      
      {/* Ombre portée pour plus de profondeur */}
      <div className="absolute inset-0 -z-10 transform translate-y-4 bg-amber-100 rounded-lg opacity-50" />
    </div>
  );
};

export default TornPaper;
