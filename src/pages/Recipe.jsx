import { useParams } from 'react-router-dom';
import useFetchData from '../hooks/useFetch';
import { useFavorites } from '../context/FavoritesContext';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';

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
        return <Spinner/>;
    }

    if (error) {
        return <ErrorMessage message={error}/>;
    }

    // Check if recipe exists
    const recipe = data?.meals?.[0];

    if (!recipe) {
        return <p>Recipe not found.</p>;
    }

    // Check if recipe is a favorite
    const favorite = favorites.includes(recipe.idMeal);

    // Toggle favorite
    const handleFavorite = () => {
        if (favorite) {
            removeFavorite(recipe.idMeal);
        } else {
            addFavorite(recipe.idMeal);
        }
    };

    // Ingredients and measurements
    const ingredients = Array.from({ length: 20 }, (_, index) => {
        const number = index + 1;

        return {
            ingredient: recipe[`strIngredients${number}`],
            measure: recipe[`strMeasure${number}`]
        };
    }).filter(item => item.ingredient?.trim());

    return (
        <main>
            <h1>{recipe.strMeal}</h1>

            <img 
            src={recipe.strMealThumb}
            alt={recipe.strMeal}
            width="300" />

            <p>Category: {recipe.strCategory}</p>
            <p>Cuisine: {recipe.strArea}</p>

            <button onClick={handleFavorite}>
                {favorite ? 'Remove Favorite' : 'Add to Favorites'}
            </button>

            <section>
                <h2>Ingredients</h2>

                <ul>
                    {ingredients.map((item, index) => (
                        <li key={index}>
                            {item.measure} {item.ingredient}
                        </li>
                    ))}
                </ul>
            </section>

            <section>
                <h2>Instructions</h2>
                <p>{recipe.strInstructions}</p>
            </section>

        </main>
    );
}