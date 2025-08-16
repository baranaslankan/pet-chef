import React, { useEffect, useState } from 'react';

const ProductDetail = ({ code }) => {
  const [product, setProduct] = useState(null);
  const [nutrition, setNutrition] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await fetch(`https://world.openpetfoodfacts.org/api/v0/product/${code}.json`);
        const data = await res.json();
        setProduct(data.product);
        if (data.product && data.product.product_name) {
          const nutRes = await fetch(`https://api.api-ninjas.com/v1/nutrition?query=${encodeURIComponent(data.product.product_name)}`, {
            headers: { 'X-Api-Key': process.env.REACT_APP_API_NINJAS_KEY }
          });
          if (nutRes.ok) {
            const nutData = await nutRes.json();
            setNutrition(nutData[0]);
          }
        }
      } catch (err) {
        setError('Product information could not be retrieved.');
      }
      setLoading(false);
    };
    fetchProduct();
  }, [code]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="error">{error}</p>;
  if (!product) return <p>Product not found.</p>;

  return (
    <div className="product-detail">
      <h2>{product.product_name}</h2>
      <p><b>Brand:</b> {product.brands}</p>
      <p><b>Ingredients:</b> {product.ingredients_text || 'No information'}</p>
      <p><b>Barcode:</b> {product.code}</p>
      <h3>Nutritional Values</h3>
      {nutrition ? (
        <ul>
          <li>Calories: {nutrition.calories} kcal</li>
          <li>Protein: {nutrition.protein_g} g</li>
          <li>Fat: {nutrition.fat_total_g} g</li>
          <li>Carbohydrate: {nutrition.carbohydrates_total_g} g</li>
        </ul>
      ) : <p>Nutrition analysis not found.</p>}
    </div>
  );
};

export default ProductDetail;
