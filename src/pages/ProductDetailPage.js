import React from 'react';
import { useParams } from 'react-router-dom';
import ProductDetail from '../components/ProductDetail';
import Recommendation from '../components/Recommendation';

const ProductDetailPage = () => {
  const { code } = useParams();
  // Recommendation bileşeni ProductDetail içinden nutrition prop'u ile kullanılacak
  return (
    <div className="container">
      <ProductDetail code={code} />
      {/* Recommendation nutrition prop'u ProductDetail'dan alınarak eklenmeli */}
    </div>
  );
};

export default ProductDetailPage;
