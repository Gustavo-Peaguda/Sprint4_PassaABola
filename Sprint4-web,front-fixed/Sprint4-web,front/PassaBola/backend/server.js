const express = require('express');
const session = require('express-session');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();

const fs = require('fs');
const DATA_DIR = path.join(__dirname, 'Data');

// Modificação Sprint 3: garantir pasta Data e arquivos iniciais (products, contacts, cart)
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR);
}
const productsFile = path.join(DATA_DIR, 'products.json');
const contactsFile = path.join(DATA_DIR, 'contacts.json');
const cartFile = path.join(DATA_DIR, 'cart.json');

function readJson(filePath, defaultData) {
  try {
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, JSON.stringify(defaultData, null, 2));
      return defaultData;
    }
    const raw = fs.readFileSync(filePath);
    return JSON.parse(raw);
  } catch (err) {
    console.error('readJson error', filePath, err);
    return defaultData;
  }
}
function writeJson(filePath, data) {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
    return true;
  } catch (err) {
    console.error('writeJson error', filePath, err);
    return false;
  }
}


// Middlewares
app.use(bodyParser.json());
app.use(cors({
  origin: ['http://localhost:3000','http://127.0.0.1:3000','http://localhost:5173','http://127.0.0.1:5173'],
  credentials: true
}));
app.use(session({
  name: 'passabola.sid',
  secret: process.env.SESSION_SECRET || 'dev_session_secret_change_me',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false, httpOnly: true, maxAge: 1000 * 60 * 60 } // 1 hour
}));

// Demo user (in-memory). Replace with DB in production.
const DEMO_USER = { email: 'teste@teste.com', senha: '123456', nome: 'Usuário Teste' };


//API's
// Login 
app.post('/api/login', (req, res) => {
  const { email, senha } = req.body || {};
  if (!email || !senha) return res.status(400).json({ ok: false, message: 'Email e senha obrigatórios' });

  if (email === DEMO_USER.email && senha === DEMO_USER.senha) {
    // create session
    req.session.user = { email: DEMO_USER.email, nome: DEMO_USER.nome };
    return res.json({ ok: true, message: 'Autenticado com sucesso', user: req.session.user });
  } else {
    return res.status(401).json({ ok: false, message: 'Credenciais inválidas' });
  }
});

// Logout
app.post('/api/logout', (req, res) => {
  req.session.destroy(err => {
    if (err) {
      return res.status(500).json({ ok: false, message: 'Erro ao encerrar sessão' });
    }
    res.clearCookie('passabola.sid');
    return res.json({ ok: true, message: 'Logout efetuado' });
  });
});


app.get('/api/check-auth', (req, res) => {
  if (req.session && req.session.user) {
    return res.json({ authenticated: true, user: req.session.user });
  }
  return res.json({ authenticated: false });
});




// Modificação Sprint 3: Endpoints CRUD para produtos, contatos e carrinho (persistidos em backend/Data)
// Products
app.get('/api/products', (req, res) => {
  const data = readJson(productsFile, { products: [] });
  res.json(data);
});

app.post('/api/products', (req, res) => {
  const body = req.body;
  const data = readJson(productsFile, { products: [] });
  const id = Date.now();
  const product = { id, ...body };
  data.products.push(product);
  writeJson(productsFile, data);
  res.status(201).json(product);
});

app.put('/api/products/:id', (req, res) => {
  const id = Number(req.params.id);
  const data = readJson(productsFile, { products: [] });
  const idx = data.products.findIndex(p => p.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Produto não encontrado' });
  data.products[idx] = { ...data.products[idx], ...req.body };
  writeJson(productsFile, data);
  res.json(data.products[idx]);
});

app.delete('/api/products/:id', (req, res) => {
  const id = Number(req.params.id);
  const data = readJson(productsFile, { products: [] });
  data.products = data.products.filter(p => p.id !== id);
  writeJson(productsFile, data);
  res.json({ ok: true });
});

// Contacts
app.get('/api/contacts', (req, res) => {
  const data = readJson(contactsFile, { contacts: [] });
  res.json(data);
});

app.post('/api/contacts', (req, res) => {
  const body = req.body;
  const data = readJson(contactsFile, { contacts: [] });
  const id = Date.now();
  const contact = { id, ...body };
  data.contacts.push(contact);
  writeJson(contactsFile, data);
  res.status(201).json(contact);
});

app.put('/api/contacts/:id', (req, res) => {
  const id = Number(req.params.id);
  const data = readJson(contactsFile, { contacts: [] });
  const idx = data.contacts.findIndex(c => c.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Contato não encontrado' });
  data.contacts[idx] = { ...data.contacts[idx], ...req.body };
  writeJson(contactsFile, data);
  res.json(data.contacts[idx]);
});

app.delete('/api/contacts/:id', (req, res) => {
  const id = Number(req.params.id);
  const data = readJson(contactsFile, { contacts: [] });
  data.contacts = data.contacts.filter(c => c.id !== id);
  writeJson(contactsFile, data);
  res.json({ ok: true });
});

// Cart
app.get('/api/cart', (req, res) => {
  const data = readJson(cartFile, { cart: [] });
  res.json(data);
});

app.post('/api/cart', (req, res) => {
  const body = req.body;
  const data = readJson(cartFile, { cart: [] });
  // Modificação Sprint 3: gerar id único e agregar por productId quando aplicável
  const productId = body.productId || body.id || null;
  if (productId) {
    const existing = data.cart.find(i => String(i.productId) === String(productId));
    if (existing) {
      existing.quantity = (existing.quantity || 1) + (body.quantity || 1);
      existing.updatedAt = Date.now();
      writeJson(cartFile, data);
      return res.status(200).json(existing);
    }
  }
  const id = String(Date.now()) + '-' + Math.floor(Math.random()*1000000);
  const item = { id, productId: productId, title: body.title || body.productTitle || '', img: body.img || '', desc: body.desc || '', price: body.price || '', quantity: body.quantity || 1, createdAt: Date.now() };
  data.cart.push(item);
  writeJson(cartFile, data);
  res.status(201).json(item);
});

app.delete('/api/cart/:id', (req, res) => {
  const id = String(req.params.id);
  const removeAll = req.query && req.query.all === 'true';
  const data = readJson(cartFile, { cart: [] });
  const idx = data.cart.findIndex(i => String(i.id) === id);
  if (idx === -1) return res.status(404).json({ error: 'Item do carrinho não encontrado' });
  if (removeAll || (data.cart[idx].quantity || 1) <= 1) {
    data.cart.splice(idx,1);
  } else {
    data.cart[idx].quantity = (data.cart[idx].quantity || 1) - 1;
  }
  writeJson(cartFile, data);
  res.json({ ok: true });
});

// Endpoint de Dashboard Dinâmico (Dados simulados para demonstração)
app.get('/api/dashboard-stats', (req, res) => {
  // Simulação de dados dinâmicos
  const stats = {
    totalJogadoras: 150 + Math.floor(Math.random() * 50),
    timesCadastrados: 12 + Math.floor(Math.random() * 5),
    proximosJogos: 3,
    vendasLoja: 500 + Math.floor(Math.random() * 200),
    vitorias: 12,
    empates: 10,
    derrotas: 3,
  };

  const pieData = [
    { name: 'Vitórias', value: stats.vitorias, color: '#4CAF50' },
    { name: 'Empates', value: stats.empates, color: '#FFC107' },
    { name: 'Derrotas', value: stats.derrotas, color: '#F44336' },
  ];

  res.json({ stats, pieData });
});

app.get('/api/health', (req, res) => res.json({ status: 'ok', time: Date.now() }));



const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Servidor backend rodando na porta ${PORT}`));

module.exports = app;
