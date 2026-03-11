import React from 'react';

const categoryEmoji = {
  'Парфюмерия': '🌸',
  'Тональные средства': '✨',
  'Губная помада': '💄',
  'Уход за кожей': '🧴',
  'Тени для век': '👁',
  'Консилер': '💫',
  'Хайлайтер': '⭐️',
  'Брови': '🪄',
  'Тушь': '🖤',
  'Уход за волосами': '💇',
};

export default function ProductCard({ product, onEdit, onDelete }) {
  const emoji = categoryEmoji[product.category] || '💅';
  return (
    <div className="card">
      <div className="card__top">
        <span className="card__emoji">{emoji}</span>
        <div className="card__badges">
          <span className="card__cat">{product.category}</span>
          {product.rating && <span className="card__rating">★ {product.rating}</span>}
        </div>
      </div>
      <div className="card__brand">{product.brand}</div>
      <h3 className="card__name">{product.name}</h3>
      <p className="card__desc">{product.description}</p>
      <div className="card__bottom">
        <div className="card__price">{product.price.toLocaleString('ru-RU')} ₽</div>
        <div className="card__stock">В наличии: {product.stock} шт.</div>
      </div>
      <div className="card__actions">
        <button className="cardBtn cardBtn--edit" onClick={() => onEdit(product)}>Изменить</button>
        <button className="cardBtn cardBtn--delete" onClick={() => onDelete(product.id)}>Удалить</button>
      </div>
    </div>
  );
}