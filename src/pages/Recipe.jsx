import { useParams } from 'react-router-dom';
import useFetchData from '../hooks/useFetch';
import { useFavorites } from '../context/FavoritesContext';

export default function Recipe() {
    // Pull recipe id from URL
    const { recipeId } = useParams();

    // AI URL
    const recipeUrl = recipeId ? `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${encodeURIComponent(recipeId)}` : '';

    // Fetch recipe
    const { data, loading, error } = useFetchData(recipeUrl);

    // Favorites Context
    const { favorites, addFavorite, removeFavorite } = useFavorites();

    // Loading state
    if (loading) {
        return <p>Loading recipe...</p>;
    }

    // Error state
    if (error) {
        return <p>Error: ${error}</p>;
    }

    // Check if recipe exists
    const recipe = data?.meals?.[0];

    if (!recipe) {
        return <p>Recipe not found.</p>;
    }
    
    return (
        <main>
            <h1>Recipe Details</h1>
        </main>
    );
}