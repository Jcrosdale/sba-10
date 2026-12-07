import { useState, useEffect } from "react";

export default function useLocalStorage(key, initialValue) {

    // State to store value
    const [storedValue, setStoredValue] = useState(() => {

        try {
            // Key
            const item = window.localStorage.getItem(key);

            return item ? JSON.parse(item) : initialValue;
        } catch (error) {
            return initialValue;

        }
    });

    // Save state to localStorage with changes
    useEffect(() => { 
        try {
            window.localStorage.setItem(key, JSON.stringify(storedValue));
        } catch (error) {
            console.error('Error saving to localStorage:', error)
        }
    }, [key, storedValue]);

    return [storedValue, setStoredValue]

}