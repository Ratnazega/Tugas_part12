import { conn, DataTypes } from "./connection.js";

const Customers = conn.define(
  "customers",
  {
    name: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    phone: { type: DataTypes.STRING, allowNull: true }
  },
  {
    freezeTableName: true,
    timestamps: false
  }
);

export default Customers;
