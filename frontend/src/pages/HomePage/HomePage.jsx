import React, { useEffect, useState } from 'react';
import './HomePage.scss';
import ProductGrid from '../../components/ProductGrid';
import ProductForm from '../../components/ProductForm';
import { api } from '../../api';

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [formMode, setFormMode] = useState('create');
  const [editing, setEditing] = useState(null);

  useEffect(() => { load(); }, []);

  const load = async () => {
    try {
      setLoading(true);
      setProducts(await api.getProducts());
    } catch { alert('Ошибка загрузки товаров'); }
    finally { setLoading(false); }
  };

  const openCreate = () => { setFormMode('create'); setEditing(null); setFormOpen(true); };
  const openEdit = p => { setFormMode('edit'); setEditing(p); setFormOpen(true); };
  const closeForm = () => { setFormOpen(false); setEditing(null); };

  const handleDelete = async (id) => {
    if (!window.confirm('Удалить товар?')) return;
    try { await api.deleteProduct(id); setProducts(p => p.filter(x => x.id !== id)); }
    catch { alert('Ошибка удаления'); }
  };

const handleSubmit = async (payload) => {
    try {
      if (formMode === 'create') {
        const created = await api.createProduct(payload);
        setProducts(p => [...p, created]);
      } else {
        const updated = await api.updateProduct(payload.id, payload);
        setProducts(p => p.map(x => x.id === payload.id ? updated : x));
      }
      closeForm();
    } catch { alert('Ошибка сохранения'); }
  };

  return (
    <div className="page">
      <header className="header">
        <div className="header__inner">
          <div className="header__logo">
            <span className="header__icon">💄</span>
            <div>
              <div className="header__title">Glamour Beauty</div>
              <div className="header__sub">Люксовая косметика и уход</div>
            </div>
          </div>
          <button className="addBtn" onClick={openCreate}>+ Добавить товар</button>
        </div>
      </header>

      <div className="hero">
        <div className="hero__inner">
          <h2 className="hero__title">Каталог продукции</h2>
          <p className="hero__sub">Откройте для себя мир красоты</p>
        </div>
      </div>

      <main className="main">
        <div className="container">
          {loading ? <div className="empty">Загрузка...</div> : (
            <ProductGrid products={products} onEdit={openEdit} onDelete={handleDelete} />
          )}
        </div>
      </main>

      <footer className="footer">
        <div className="footer__inner">© 2026 Glamour Beauty · Всё для красоты</div>
      </footer>

      <ProductForm open={formOpen} mode={formMode} initialProduct={editing} onClose={closeForm} onSubmit={handleSubmit} />
    </div>
  );
}