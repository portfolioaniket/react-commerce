import { createContext, useContext, useState } from "react";
import Toast from "../../components/Toast";

const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
  const [toasts, setToast] = useState([]);

  const addToast = (message, type = "success") => {
    const id = Date.now();
    const newToast = { id, type, message };
    setToast((prev) => [...prev, newToast]);
    setTimeout(() => {
      removeToast(id);
    }, 3000);
  };

  const removeToast = (id) => {
    setToast((prev) => prev.filter((toast) => toast.id != id));
  };

  return (
    <ToastContext.Provider value={{ addToast }}>
      <Toast toasts={toasts} removeToast={removeToast} />

      {children}
    </ToastContext.Provider>
  );
};

export const useToast = () => useContext(ToastContext);

export default ToastContext;
