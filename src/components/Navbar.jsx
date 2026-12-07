// Navbar

// Import
import { NavLink, useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function Navbar() {

    const [query, setQuery] = useState('');
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();

        const searchTerm = query.trim();

        if (!searchTerm) {
            return;
        }

        navigate(`/search?query=${encodeURIComponent(searchTerm)}`);
        setQuery('');
    };

    return (
        <nav>
            <ul>
                <li><NavLink to='/'>Home</NavLink></li>
                <li><NavLink to='/favorites'>Favorites</NavLink></li>
        
            </ul>

            <form onSubmit={handleSearch}>
                <input
                    type="text"
                    placeholder="Search recipes..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)} />

                <button type="submit">Search</button>
            </form>
        </nav>
    )
}


