import { createContext, useContext, useState } from 'react';
import { clients as initialClients } from '../data/mockData';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [clients, setClients] = useState(initialClients);
  const [toasts, setToasts] = useState([]);

  function login() {
    setIsLoggedIn(true);
  }

  function logout() {
    setIsLoggedIn(false);
  }

  function addToast(message, type = 'success') {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  }

  function updateClientStatus(clientId, newStatus) {
    setClients(prev =>
      prev.map(c => c.id === clientId ? { ...c, status: newStatus } : c)
    );
  }

  function addReminder(clientId, message) {
    const today = new Date();
    const formatted = today.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
    const newReminder = {
      id: `r${Date.now()}`,
      message,
      sentOn: formatted,
      channel: 'Email',
    };
    setClients(prev =>
      prev.map(c =>
        c.id === clientId
          ? { ...c, reminders: [...c.reminders, newReminder], lastActivity: formatted }
          : c
      )
    );
    return newReminder;
  }

  function addDocumentRequest(clientId, docName) {
    const newDoc = {
      id: `d${Date.now()}`,
      name: docName,
      uploadedOn: null,
      status: 'pending',
    };
    setClients(prev =>
      prev.map(c =>
        c.id === clientId
          ? {
              ...c,
              documents: [...c.documents, newDoc],
              pendingItems: [...c.pendingItems, docName],
            }
          : c
      )
    );
    return newDoc;
  }

  function updateClientNotes(clientId, notes) {
    setClients(prev =>
      prev.map(c => c.id === clientId ? { ...c, notes } : c)
    );
  }

  return (
    <AppContext.Provider value={{
      isLoggedIn,
      login,
      logout,
      clients,
      updateClientStatus,
      addReminder,
      addDocumentRequest,
      updateClientNotes,
      toasts,
      addToast,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
