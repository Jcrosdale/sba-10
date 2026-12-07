// Imports
import { createContext, useContext } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

// Context
const FavoritesContext = createContext(undefined);

// Provider
export const FavoritesProvider = ({ children }) => {
    // Store favorite recipe IDs in state and localStorage
    // Empty array is the initial value
    const [favorites, setFavorites] = useLocalStorage('favorites', []);
    
    // Adds a recipe ID to favorites
    const addFavorite = (id) => {
        if (!favorites.includes(id)) {
            setFavorites([...favorites, id]);
        }
    };
    // Remove a recipe ID from favorites
    const removeFavorite = (id) => {
        setFavorites(favorites.filter(favoriteId => favoriteId !== id));
    };
    // Check if favorited
    const isFavorite = (id) => {
        return favorites.includes(id);
    };

    // Provide state and functions to child components
   return (
    <FavoritesContext.Provider
        value={{
            favorites,
            addFavorite,
            removeFavorite,
            isFavorite
        }}
    >
        {children}
    </FavoritesContext.Provider>
);
    
}

// Custom hook
export const useFavorites = () => {
    const context = useContext(FavoritesContext);
    
    // Error if outside provider
    if (context === undefined) {
        throw new Error('useFavorites must be used within a FavoritesProvider');
        };

    return context;
};
