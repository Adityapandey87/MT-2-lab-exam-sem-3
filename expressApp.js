import express from "express";

const app = express();
const PORT = 5000;

// Q1: Initial menu data (Part A uses a JavaScript array, not MongoDB).
let dishes = [
  { id: 1, name: "Veg Burger", cuisine: "Western", category: "Snacks", price: 90, quantityAvailable: 20 },
  { id: 2, name: "Paneer Wrap", cuisine: "Indian", category: "Snacks", price: 120, quantityAvailable: 0 },
  { id: 3, name: "Masala Dosa", cuisine: "South Indian", category: "Breakfast", price: 80, quantityAvailable: 15 }
];

// Q4: Logging middleware - runs for every request.
app.use((req, res, next) => {
  console.log(`${req.method} ${req.originalUrl}`);
  next();
});

// Parse JSON and forward malformed JSON errors to error middleware.
app.use(express.json());

// Q1: HTML responses.
app.get("/", (req, res) => {
  res.status(200).send(`
    <!DOCTYPE html>
    <html>
      <head><title>Campus Canteen</title></head>
      <body>
        <h1>Welcome to Campus Canteen!</h1>
        <p>Fresh, tasty food for every student.</p>
        <a href="/timings">View serving hours</a>
      </body>
    </html>
  `);
});

app.get("/timings", (req, res) => {
  res.status(200).send(`
    <!DOCTYPE html>
    <html>
      <head><title>Canteen Timings</title></head>
      <body>
        <h1>Campus Canteen</h1>
        <p>Serving hours: Monday to Saturday, 8:00 AM - 6:00 PM</p>
      </body>
    </html>
  `);
});

// Q2: Get all dishes or filter by category.
app.get("/dishes", (req, res) => {
  const { category } = req.query;
  const result = category
    ? dishes.filter(dish => dish.category.toLowerCase() === String(category).toLowerCase())
    : dishes;
  res.status(200).json(result);
});

// Q2: Get one dish by route parameter.
app.get("/dishes/:id", (req, res) => {
  const id = Number(req.params.id);
  const dish = dishes.find(item => item.id === id);

  if (!dish) {
    return res.status(404).json({ message: "Dish not found" });
  }
  res.status(200).json(dish);
});

// Q3: Add a new dish.
app.post("/dishes", (req, res) => {
  const { id, name, cuisine, category, price, quantityAvailable } = req.body ?? {};
  const requiredValues = [id, name, cuisine, category, price, quantityAvailable];

  if (requiredValues.some(value => value === undefined || value === null || value === "")) {
    return res.status(400).json({ message: "All fields are required" });
  }
  if (!Number.isFinite(Number(price)) || Number(price) <= 0) {
    return res.status(400).json({ message: "Price must be a positive number" });
  }
  if (!Number.isInteger(Number(id))) {
    return res.status(400).json({ message: "ID must be an integer" });
  }
  if (dishes.some(dish => dish.id === Number(id))) {
    return res.status(409).json({ message: "Dish ID already exists" });
  }

  const newDish = {
    id: Number(id),
    name: String(name),
    cuisine: String(cuisine),
    category: String(category),
    price: Number(price),
    quantityAvailable: Number(quantityAvailable)
  };

  dishes.push(newDish);
  res.status(201).json({ message: "Dish added successfully", dish: newDish });
});

// Q3: Update details while keeping the original ID.
app.put("/dishes/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = dishes.findIndex(dish => dish.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Dish not found" });
  }

  const { id: ignoredId, ...updates } = req.body ?? {};
  dishes[index] = { ...dishes[index], ...updates, id };
  res.status(200).json({ message: "Dish updated successfully", dish: dishes[index] });
});

// Q3: Delete a dish.
app.delete("/dishes/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = dishes.findIndex(dish => dish.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Dish not found" });
  }

  const deletedDish = dishes.splice(index, 1)[0];
  res.status(200).json({ message: "Dish deleted successfully", dish: deletedDish });
});

// Q4: Unknown route handler.
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Q4: Error-handling middleware (must be registered last).
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ message: "Invalid JSON in request body" });
  }
  console.error(err.stack || err);
  res.status(500).json({ message: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Express Server running at http://localhost:${PORT}`);
});
