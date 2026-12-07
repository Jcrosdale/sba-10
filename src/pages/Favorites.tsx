// Import
import { useEffect, useState } from 'react';
import { useFavorites } from '../context/FavoritesContext';
import RecipeCard from '../components/RecipeCard';
import type { Recipe } from '../types';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';


export default function Favorites() {
    const { favorites } = useFavorites();

    const [recipes, setRecipes] = useState<Recipe[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const controller = new AbortController();

        const fetchFavorites = async() => {
            if (favorites.length === 0) {
                setRecipes([]);
                setLoading(false);
                return;
            }

            setLoading(true);
            setError(null);

            try {
                const results = await Promise.all(
                    favorites.map(async (id) => {
                        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`,
                            { signal: controller.signal }
                        );

                        if (!response.ok) {
                            throw new Error('Could not load favorite recipes.');
                        }

                        const data = await response.json();
                        return data.meals?.[0] as Recipe | undefined;
                    })
                );

                setRecipes(results.filter((recipe): recipe is Recipe => Boolean(recipe)));
            } catch (err) {
                if (err instanceof Error && err.name !== 'AbortError') {
                    setError(err.message);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        fetchFavorites();

        return () => controller.abort();
    }, [favorites]);

    if (loading) {
        return <Spinner/>;
        }
    
    if (error) {
        return <ErrorMessage message={error}/>;
        }

    return (
        <main>
            <h1>My Favorite Recipes</h1>

            {recipes.length === 0 ? (
                <p>You haven't saved any favorite recipes yet.</p>) : (
                    <section>
                        {recipes.map((recipe) => (
                            <RecipeCard
                                key={recipe.idMeal}
                                recipe={recipe}
                            />
                        ))}
                    </section>
                )}
        </main>
    );
}