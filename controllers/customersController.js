import Customers from "../models/customers.js";

export const getAllCustomers = async (req, res) => {
  console.log("TYPE OF Customers =", typeof Customers);
  console.log("Customers keys:", Object.keys(Customers || {}));
  try {
    const data = await Customers.findAll();
    res.render("customers/index", { customers: data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error: " + err.message });
  }
};
