import React, { useState } from 'react';
import SearchBar from '../components/SearchBar';
import ProductList from '../components/ProductList';

const Home = ({ history }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (query) => {
    setLoading(true);
    setError('');
    setProducts([]);
    try {
      const res = await fetch(`https://world.openpetfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(query)}&search_simple=1&action=process&json=1`);
      const data = await res.json();
      setProducts(data.products || []);
    } catch (err) {
  setError('An error occurred during search.');
    }
    setLoading(false);
  };

  const handleSelect = (code) => {
    window.location.href = `/product/${code}`;
  };

  return (
    <div className="container">
  <h1>Pet Food Analysis</h1>
      <SearchBar onSearch={handleSearch} />
  {loading && <p>Loading...</p>}
  {error && <p className="error">{error}</p>}
      <ProductList products={products} onSelect={handleSelect} />
    </div>
  );
};

export default Home;
