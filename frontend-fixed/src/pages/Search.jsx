import React, { useState } from 'react';
import { searchRecipes } from '../services/recipeService';
import RecipeCard from '../components/RecipeCard';

function Search() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);

  const handleSearch = async () => {
    const res = await searchRecipes(query);
    setResults(res);
  };

  return (
    <div>
      <input placeholder="Search by title" onChange={(e) => setQuery(e.target.value)} />
      <button onClick={handleSearch}>Search</button>
      {results.map((r) => <RecipeCard key={r._id} recipe={r} />)}
    </div>
  );
}

export default Search;
