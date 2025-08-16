import React from 'react';

const ProductList = ({ products, onSelect }) => {
  if (!products || products.length === 0) return <p>No results found.</p>;
  return (
    <ul className="product-list">
      {products.map((product) => (
        <li key={product.code} onClick={() => onSelect(product.code)}>
          {product.product_name || 'Unnamed Product'}
        </li>
      ))}
    </ul>
  );
};

export default ProductList;
