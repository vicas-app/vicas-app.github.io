import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { database } from '../firebase';
import { ref, get, set as firebaseSet } from 'firebase/database';
import { INITIAL_SITE_DATA } from '../constants';

interface DataContextType {
  siteData: typeof INITIAL_SITE_DATA;
  isLoading: boolean;
  updateData: (path: string, value: any) => Promise<void>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

// Helper to set nested properties on an object
const setNestedProperty = (obj: any, path: string, value: any) => {
    const keys = path.split('/');
    const lastKey = keys.pop();
    if (!lastKey) return obj;
    
    let current = obj;
    for (const key of keys) {
        current = current[key] = current[key] || {};
    }
    current[lastKey] = value;
    return obj;
};

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [siteData, setSiteData] = useState(INITIAL_SITE_DATA);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      const dbRef = ref(database, 'site');
      try {
        const snapshot = await get(dbRef);
        if (snapshot.exists()) {
          setSiteData(snapshot.val());
        } else {
          console.log("No data found. Initializing Firebase with default data.");
          await firebaseSet(dbRef, INITIAL_SITE_DATA);
          setSiteData(INITIAL_SITE_DATA);
        }
      } catch (error) {
        console.error("Firebase fetch failed. Falling back to local data.", error);
        // siteData is already set to INITIAL_SITE_DATA, so no state change needed for fallback
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const updateData = async (path: string, value: any) => {
    // Update local state for immediate UI feedback (optimistic update)
    setSiteData(prevData => {
        const newData = JSON.parse(JSON.stringify(prevData)); // Deep copy
        return setNestedProperty(newData, path, value);
    });

    // Persist change to Firebase
    try {
        const dataRef = ref(database, `site/${path}`);
        await firebaseSet(dataRef, value);
    } catch (error) {
        console.error(`Failed to update Firebase at path: ${path}`, error);
        // Here you could implement error handling, like showing a notification
        // to the user that their change could not be saved.
    }
  };

  return (
    <DataContext.Provider value={{ siteData, isLoading, updateData }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};