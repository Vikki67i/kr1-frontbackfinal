const express = require('express');
const { nanoid } = require('nanoid');
const cors = require('cors');
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const app = express();
const port = 3000;

app.use(express.json());
app.use(cors({
  origin: 'http://localhost:3001',
  methods: ['GET', 'POST', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

app.use((req, res, next) => {
  res.on('finish', () => {
    console.log(`[${new Date().toISOString()}] [${req.method}] ${res.statusCode} ${req.path}`);
    if (['POST', 'PUT', 'PATCH'].includes(req.method)) console.log('Body:', req.body);
  });
  next();
});

let products = [
  { id: nanoid(6), name: 'Chanel N°5 Eau de Parfum', brand: 'Chanel', category: 'Парфюмерия', description: 'Легендарный аромат с нотами иланг-иланга, розы и жасмина. 100 мл.', price: 18990, stock: 5, rating: 5.0 },
  { id: nanoid(6), name: 'Dior Backstage Foundation', brand: 'Dior', category: 'Тональные средства', description: 'Тональный крем с легким покрытием и натуральным финишем. SPF 20.', price: 4990, stock: 12, rating: 4.8 },
  { id: nanoid(6), name: 'MAC Ruby Woo Lipstick', brand: 'MAC', category: 'Губная помада', description: 'Культовая матовая помада насыщенного красного цвета с ретро-матовым финишем.', price: 2490, stock: 20, rating: 4.9 },
  { id: nanoid(6), name: 'La Mer Crème de la Mer', brand: 'La Mer', category: 'Уход за кожей', description: 'Знаменитый увлажняющий крем с Miracle Broth для восстановления кожи.', price: 24990, stock: 3, rating: 4.9 },
  { id: nanoid(6), name: 'Urban Decay Naked Palette', brand: 'Urban Decay', category: 'Тени для век', description: '12 оттенков нюдовых теней — от матовых до шиммерных.', price: 5490, stock: 8, rating: 4.8 },
  { id: nanoid(6), name: 'Charlotte Tilbury Pillow Talk', brand: 'Charlotte Tilbury', category: 'Губная помада', description: 'Розово-бежевая помада оттенка nude-pink, идеальна для любого образа.', price: 3290, stock: 15, rating: 4.9 },
  { id: nanoid(6), name: 'Dyson Supersonic Hair Dryer', brand: 'Dyson', category: 'Уход за волосами', description: 'Профессиональный фен с технологией Air Multiplier для бережной сушки.', price: 39990, stock: 4, rating: 4.7 },
  { id: nanoid(6), name: 'Estée Lauder Advanced Night Repair', brand: 'Estée Lauder', category: 'Уход за кожей', description: 'Ночная восстанавливающая сыворотка с гиалуроновой кислотой. 50 мл.', price: 8490, stock: 10, rating: 4.8 },
  { id: nanoid(6), name: 'NARS Radiant Creamy Concealer', brand: 'NARS', category: 'Консилер', description: 'Консилер с полным покрытием и сияющим финишем, скрывает несовершенства.', price: 3490, stock: 18, rating: 4.7 },
  { id: nanoid(6), name: 'YSL Touche Éclat', brand: 'YSL', category: 'Хайлайтер', description: 'Легендарный карандаш-хайлайтер для сияния кожи, оттенок 1 Luminous Radiance.', price: 4290, stock: 11, rating: 4.9 },
  { id: nanoid(6), name: 'Benefit Gimme Brow+', brand: 'Benefit', category: 'Брови', description: 'Гель для бровей с микроволокнами для натурального пышного объема.', price: 2990, stock: 14, rating: 4.6 },
  { id: nanoid(6), name: 'Lancôme Hypnôse Mascara', brand: 'Lancôme', category: 'Тушь', description: 'Тушь для ресниц с разделяющим эффектом и интенсивным объемом.', price: 3790, stock: 9, rating: 4.7 },
];

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API магазина косметики',
      version: '1.0.0',
      description: 'REST API для управления каталогом косметики',
    },
    servers: [{ url: `http://localhost:${port}`, description: 'Локальный сервер' }],
  },
  apis: ['./app.js'],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));


/**
 * @swagger
 * components:
 *   schemas:
 *     Product:
 *       type: object
 *       required: [name, brand, category, description, price, stock]
 *       properties:
 *         id:
 *           type: string
 *         name:
 *           type: string
 *         brand:
 *           type: string
 *         category:
 *           type: string
 *         description:
 *           type: string
 *         price:
 *           type: number
 *         stock:
 *           type: integer
 *         rating:
 *           type: number
 *       example:
 *         id: "abc123"
 *         name: "Chanel N°5"
 *         brand: "Chanel"
 *         category: "Парфюмерия"
 *         description: "Легендарный аромат"
 *         price: 18990
 *         stock: 5
 *         rating: 5.0
 */

function findOr404(id, res) {
  const p = products.find(p => p.id === id);
  if (!p) { res.status(404).json({ error: 'Not found' }); return null; }
  return p;
}

/**
 * @swagger
 * /api/products:
 *   get:
 *     summary: Получить все товары
 *     tags: [Products]
 *     responses:
 *       200:
 *         description: Список товаров
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Product'
 */
app.get('/api/products', (req, res) => res.json(products));

/**
 * @swagger
 * /api/products/{id}:
 *   get:
 *     summary: Получить товар по ID
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Данные товара
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       404:
 *         description: Не найден
 */
app.get('/api/products/:id', (req, res) => {
  const p = findOr404(req.params.id, res);
  if (p) res.json(p);
});

/**
 * @swagger
 * /api/products:
 *   post:
 *     summary: Создать товар
 *     tags: [Products]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, brand, category, description, price, stock]
 *             properties:
 *               name:
 *                 type: string
 *               brand:
 *                 type: string
 *               category:
 *                 type: string
 *               description:
 *                 type: string
 *               price:
 *                 type: number
 *               stock:
 *                 type: integer
 *               rating:
 *                 type: number
 *     responses:
 *       201:
 *         description: Товар создан
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       400:
 *         description: Ошибка
 */
app.post('/api/products', (req, res) => {
  const { name, brand, category, description, price, stock, rating } = req.body;
  if (!name || !brand || !category || !description || price == null || stock == null)
    return res.status(400).json({ error: 'Missing required fields' });
  const item = {
    id: nanoid(6),
    name: name.trim(), brand: brand.trim(),
    category: category.trim(), description: description.trim(),
    price: Number(price), stock: Number(stock),
    rating: rating != null ? Number(rating) : null,
  };
  products.push(item);
  res.status(201).json(item);
});


/**
 * @swagger
 * /api/products/{id}:
 *   patch:
 *     summary: Обновить товар
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               brand:
 *                 type: string
 *               category:
 *                 type: string
 *               description:
 *                 type: string
 *               price:
 *                 type: number
 *               stock:
 *                 type: integer
 *               rating:
 *                 type: number
 *     responses:
 *       200:
 *         description: Обновлённый товар
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       404:
 *         description: Не найден
 */
app.patch('/api/products/:id', (req, res) => {
  const p = findOr404(req.params.id, res);
  if (!p) return;
  const { name, brand, category, description, price, stock, rating } = req.body;
  if (name !== undefined) p.name = name.trim();
  if (brand !== undefined) p.brand = brand.trim();
  if (category !== undefined) p.category = category.trim();
  if (description !== undefined) p.description = description.trim();
  if (price !== undefined) p.price = Number(price);
  if (stock !== undefined) p.stock = Number(stock);
  if (rating !== undefined) p.rating = Number(rating);
  res.json(p);
});

/**
 * @swagger
 * /api/products/{id}:
 *   delete:
 *     summary: Удалить товар
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Удалён
 *       404:
 *         description: Не найден
 */
app.delete('/api/products/:id', (req, res) => {
  if (!products.some(p => p.id === req.params.id))
    return res.status(404).json({ error: 'Not found' });
  products = products.filter(p => p.id !== req.params.id);
  res.status(204).send();
});

app.use((req, res) => res.status(404).json({ error: 'Not found' }));
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(port, () => {
  console.log(`Сервер запущен на http://localhost:${port}`);
  console.log(`Swagger UI: http://localhost:${port}/api-docs`);
});