import React from 'react';
import ProductCard from './ProductCard';

export default function ProductGrid({ products, onEdit, onDelete }) {
  if (!products.length) return <div className="empty">Каталог пуст 💄</div>;
  return (
    <div className="grid">
      {products.map(p => <ProductCard key={p.id} product={p} onEdit={onEdit} onDelete={onDelete} />)}
    </div>
  );
}