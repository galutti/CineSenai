import { createContext, useContext, useState } from 'react';
// 1. no topo do arquivo
import { useToast } from '../context/ToastContext';

// 2. dentro do componente, junto dos estados (antes de qualquer if com return)
  
const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
  const [mensagem, setMensagem] = useState(null);   // { texto, tipo } ou null

  const showToast = (texto, tipo = 'success') => {
    setMensagem({ texto, tipo });
    setTimeout(() => setMensagem(null), 3000);
    const { showToast } = useToast();
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {mensagem && (
        <div className="toast-container">
          <div className={`toast toast-${mensagem.tipo}`}>{mensagem.texto}</div>
        </div>
      )}
    </ToastContext.Provider>
  );
};

export const useToast = () => useContext(ToastContext);