import React, { useEffect, useState } from 'react';

const EMPTY = { name: '', brand: '', category: '', description: '', price: '', stock: '', rating: '' };

export default function ProductForm({ open, mode, initialProduct, onClose, onSubmit }) {
  const [form, setForm] = useState(EMPTY);

  useEffect(() => {
    if (!open) return;
    setForm(initialProduct ? {
      name: initialProduct.name, brand: initialProduct.brand,
      category: initialProduct.category, description: initialProduct.description,
      price: String(initialProduct.price), stock: String(initialProduct.stock),
      rating: initialProduct.rating != null ? String(initialProduct.rating) : '',
    } : EMPTY);
  }, [open, initialProduct]);

  if (!open) return null;

  const set = f => e => setForm(p => ({ ...p, [f]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.brand.trim() || !form.category.trim() || !form.description.trim())
      return alert('Заполните все обязательные поля');
    const price = Number(form.price);
    const stock = Number(form.stock);
    if (!Number.isFinite(price) || price < 0) return alert('Некорректная цена');
    if (!Number.isInteger(stock) || stock < 0) return alert('Некорректное количество');
    onSubmit({
      id: initialProduct?.id,
      name: form.name.trim(), brand: form.brand.trim(),
      category: form.category.trim(), description: form.description.trim(),
      price, stock,
      rating: form.rating !== '' ? Number(form.rating) : null,
    });
  };

  const fields = [
    { label: 'Название', field: 'name', placeholder: 'Например, Chanel N°5' },
    { label: 'Бренд', field: 'brand', placeholder: 'Например, Chanel' },
    { label: 'Категория', field: 'category', placeholder: 'Например, Парфюмерия' },
    { label: 'Описание', field: 'description', placeholder: 'Краткое описание товара' },
    { label: 'Цена (₽)', field: 'price', placeholder: 'Например, 4990' },
    { label: 'Количество', field: 'stock', placeholder: 'Например, 10' },
    { label: 'Рейтинг (0–5)', field: 'rating', placeholder: 'Например, 4.8 (необязательно)' },
  ];

  return (
    <div className="overlay" onMouseDown={onClose}>
      <div className="modal" onMouseDown={e => e.stopPropagation()}>
        <div className="modal__header">
          <span className="modal__icon">💄</span>
          <h2 className="modal__title">{mode === 'edit' ? 'Редактировать товар' : 'Добавить товар'}</h2>
          <button className="modal__close" onClick={onClose}>✕</button>
        </div>
        <form className="modal__form" onSubmit={handleSubmit}>
          {fields.map(({ label, field, placeholder }) => (
            <label className="field" key={field}>
              <span className="field__label">{label}</span>
              <input className="field__input" value={form[field]} onChange={set(field)} placeholder={placeholder} />
            </label>
          ))}
          <div className="modal__footer">
            <button type="button" className="modalBtn modalBtn--cancel" onClick={onClose}>Отмена</button>
            <button type="submit" className="modalBtn modalBtn--submit">
              {mode === 'edit' ? 'Сохранить' : 'Добавить'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}