require("dotenv").config();
const mongoose = require("mongoose");

const Role = require("../models/Role");
const Permission = require("../models/Permission");

mongoose.connect(process.env.MONGO_URI);

const seed = async () => {
  await Permission.deleteMany();
  await Role.deleteMany();

  const permissions = await Permission.insertMany([
    { name: "user.view" },
    { name: "role.create" },
    { name: "role.view" }
  ]);

  const adminRole = await Role.create({
    name: "admin",
    permissions: permissions.map(p => p._id)
  });

  const userRole = await Role.create({
    name: "user",
    permissions: permissions
      .filter(p => p.name === "user.view")
      .map(p => p._id)
  });

  console.log("Roles & permissions seeded");
  process.exit();
};

seed();
