// Imports
import { useParams } from 'react-router-dom';
import useFetchData from '../hooks/useFetch';
import RecipeCard from '../components/RecipeCard';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';

export default function Category() {
    const { categoryName } = useParams();

    const categoryUrl = `https://www.themealdb.com/api/json/v1/1/filter.php?c=${encodeURIComponent(categoryName || '')}`;

    // Fetch recipe
    const { data, loading, error } = useFetchData(categoryUrl);

    // Loading state
    if (loading) {
        return <Spinner />;
    }

    if (error) {
        return <ErrorMessage message={error} />;
    }

    return (
        <main>
            <h1>{categoryName} Recipes</h1>

            {!data?.meals || data.meals.length === 0 ? (
                <p>No recipes found in this category.</p>) : (
                    <section>
                        {data.meals.map((recipe) => (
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
