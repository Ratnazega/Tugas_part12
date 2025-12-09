// routes/customersRoute.js
import express from "express";
import Customers from "../models/customers.js";

const router = express.Router();

// Tampilkan semua customer
router.get("/", async (req, res) => {
  try {
    const data = await Customers.findAll();
    res.render("index", { customers: data });
  } catch (err) {
    res.status(500).send("Error: " + err.message);
  }
});

// Halaman tambah
router.get("/add", (req, res) => {
  res.render("addCustomers");
});

// Tambah customer
router.post("/add", async (req, res) => {
  try {
    await Customers.create({
      name: req.body.name,
      email: req.body.email,
      phone: req.body.phone,
    });
    res.redirect("/customers");
  } catch (err) {
    res.status(500).send("Error: " + err.message);
  }
});

// Halaman edit
router.get("/edit/:id", async (req, res) => {
  const customer = await Customers.findByPk(req.params.id);
  if (!customer) return res.send("Customer tidak ditemukan!");
  res.render("editCustomers", { customer });
});

// Update customer
router.post("/edit/:id", async (req, res) => {
  await Customers.update(req.body, { where: { id: req.params.id } });
  res.redirect("/customers");
});

// Hapus customer
router.get("/delete/:id", async (req, res) => {
  await Customers.destroy({ where: { id: req.params.id } });
  res.redirect("/customers");
});

export default router;
