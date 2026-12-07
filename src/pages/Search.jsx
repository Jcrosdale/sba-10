// Imports
import { useSearchParams } from "react-router-dom";
import useFetchData from "../hooks/useFetch";
import RecipeCard from "../components/RecipeCard";

export default function Search() {
    const [searchParams] = useSearchParams();

    // Get search term from URL
    const query = searchParams.get('query') || '';

    // API URL
    const searchUrl = query ? `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(query)}` : '';

    // Fetch matching recipes
    const { data, loading, error } = useFetchData(searchUrl);

    // Handle empty search
    if (!query.trim()) {
    return <p>Enter a recipe name in the search bar.</p>;
    }
    
    if (loading) {
        return <p>Searching recipess...</p>;
    }

    if (error) {
        return <p>Error: {error}</p>;
    }

    return (
        <main>
            <h1>Search Results for "{query}"</h1>

            {!data?.meals ? (
                <p> No recipes found. Try another search.</p>) : (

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