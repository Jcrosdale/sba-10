import useFetchData from '../hooks/useFetch';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';
import { Link } from 'react-router-dom';

const categoryUrl = 'https://www.themealdb.com/api/json/v1/1/categories.php';

export default function Home() {
    const { data, loading, error } = useFetchData(categoryUrl);

    if (loading) {
        return <Spinner/>;
    }

    if (error) {
        return <ErrorMessage message={error}/>;
    }

    if (!data || !data.categories) {
        return <p>No categories found.</p>;
    }

    return (
        <main>
            <h1>Discover Recipes</h1>

            <section>
                {data.categories.map((category) => (
                    <article key={category.idCategory}>
                        <Link to={`/category/${encodeURIComponent(category.strCategory)}`}>
                        <img
                            src={category.strCategoryThumb}
                            alt={category.strCategory}
                            width="250" 
                        />

                        <h2>{category.strCategory}</h2>
                        </Link>

                        <p>{category.strCategoryDescription}</p>
                    </article>
                ))}
            </section>
        </main>
    )
}