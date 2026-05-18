const express = require("express");
const cors = require("cors");
const { nanoid } = require("nanoid");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./swagger");

const app = express();
const PORT = 3000;

app.use(cors({ origin: "http://localhost:3001" }));
app.use(express.json());

let products = [
  { id: nanoid(6), name: "MacBook", category: "Laptop", description: "Apple laptop", price: 120000, stock: 5 },
  { id: nanoid(6), name: "iPhone", category: "Phone", description: "Apple phone", price: 90000, stock: 10 },
  { id: nanoid(6), name: "PlayStation 5", category: "Console", description: "Gaming console", price: 60000, stock: 3 },
  { id: nanoid(6), name: "Dell XPS", category: "Laptop", description: "Ultrabook", price: 110000, stock: 4 },
  { id: nanoid(6), name: "AirPods", category: "Accessory", description: "Wireless earbuds", price: 20000, stock: 15 }
];

app.get("/api/products", (req, res) => {
  console.log("products array contents:", products);
  res.json(products);
});

app.get("/api/products/:id", (req, res) => {
  const product = products.find(p => p.id === req.params.id);
  if (!product) return res.status(404).json({ error: "Not found" });
  res.json(product);
});

app.post("/api/products", (req, res) => {
  const newProduct = {
    id: nanoid(6),
    ...req.body,
    price: Number(req.body.price),
    stock: Number(req.body.stock)
  };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

app.patch("/api/products/:id", (req, res) => {
  const product = products.find(p => p.id === req.params.id);
  if (!product) return res.status(404).json({ error: "Not found" });
  Object.assign(product, req.body);
  res.json(product);
});

app.delete("/api/products/:id", (req, res) => {
  products = products.filter(p => p.id !== req.params.id);
  res.status(204).send();
});

app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
