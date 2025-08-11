const express = require("express");
const router = express.Router();
const employeeModel = require("../Models/employeeModel");

router.use(express.json());
router.use(express.urlencoded({ extended: true }));

function basicRoutes(nav) {
  
  
  router.get("/", async (req, res) => {
    try {
      const data = await employeeModel.find();
      res.render("home", { title: "Employee List", data, nav });
    } catch (err) {
      res.status(500).send("Error fetching employee data.");
    }
  });

  // Show Add Form
  router.get("/form", (req, res) => {
    res.render("addemploye", { title: "Add Employee", nav, emp: null });
  });

  // Add Employee
  router.post("/add", async (req, res) => {
    try {
      const newEmployee = new employeeModel({
        name: req.body.name,
        designation: req.body.designation,
        location: req.body.location,
        salary: parseFloat(req.body.salary),
      });
      await newEmployee.save();
      res.redirect("/basic");
    } catch (err) {
      res.status(500).send("Error adding employee.");
    }
  });

  // Show Edit Form
  router.get("/edit/:id", async (req, res) => {
    try {
      const emp = await employeeModel.findById(req.params.id);
      res.render("addemploye", { title: "Edit Employee", nav, emp });
    } catch (err) {
      res.status(404).send("Employee not found.");
    }
  });

  // Update Employee
  router.post("/update/:id", async (req, res) => {
    try {
      await employeeModel.findByIdAndUpdate(req.params.id, {
        name: req.body.name,
        designation: req.body.designation,
        location: req.body.location,
        salary: parseFloat(req.body.salary),
      });
      res.redirect("/basic");
    } catch (err) {
      res.status(500).send("Error updating employee.");
    }
  });

  // Delete Employee
  router.get("/delete/:id", async (req, res) => {
    try {
      await employeeModel.findByIdAndDelete(req.params.id);
      res.redirect("/basic");
    } catch (err) {
      res.status(500).send("Error deleting employee.");
    }
  });

  return router;
}

module.exports = basicRoutes;
