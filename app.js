import express from "express";
import customersRoute from "./routes/customersRoute.js";
import path from "path";
import { fileURLToPath } from "url";

// Setup untuk dirname (karena ES Modules tidak punya __dirname bawaan)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Middleware untuk membaca body form
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Set view engine EJS
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Route utama
app.get("/", (req, res) => {
  res.redirect("/customers");
});

// Gunakan routes customers
app.use("/customers", customersRoute);

// Jalankan server
app.listen(3000, () => {
  console.log("Server berjalan di http://localhost:3000");
});
