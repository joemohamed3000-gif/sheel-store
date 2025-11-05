require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const app = express();
app.use(cors());
app.use(bodyParser.json());

// simple in-memory store for preview (replace with Postgres queries)
let products = [
  { id:1, title_ar:'سماعة لاسلكية', title_en:'Wireless Headphones', price:999, img:'https://cdn-icons-png.flaticon.com/512/3081/3081559.png', supplierPrice:700 },
  { id:2, title_ar:'ساعة ذكية', title_en:'Smart Watch', price:1799, img:'https://cdn-icons-png.flaticon.com/512/2917/2917242.png', supplierPrice:1200 },
];

// public API: expose only customer-facing fields (no supplierPrice)
app.get('/api/products', (req, res) => {
  const publicProducts = products.map(p=> ({ id:p.id, title_ar:p.title_ar, title_en:p.title_en, price:p.price, img:p.img }));
  res.json(publicProducts);
});

// admin route (example) - requires admin key in header (simple stub)
app.get('/admin/products', (req,res)=>{
  const key = req.header('x-admin-key');
  if (key !== process.env.ADMIN_KEY) return res.status(401).json({error:'unauthorized'});
  res.json(products); // includes supplierPrice
});

// create product (admin)
app.post('/admin/products', (req,res)=>{
  const key = req.header('x-admin-key');
  if (key !== process.env.ADMIN_KEY) return res.status(401).json({error:'unauthorized'});
  const p = req.body;
  p.id = products.length+1;
  products.push(p);
  res.json({ok:true, product:p});
});

// supplier signup (internal)
app.post('/api/suppliers', (req,res)=>{
  const s = req.body;
  // in real app: validate & store in DB, send verification emails/admin review
  res.json({ok:true, message:'supplier received for review', supplier:s});
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=> console.log('Sheel backend running on', PORT));
