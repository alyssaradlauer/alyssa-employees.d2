import express from "express";
const router = express.Router();
export default router;

// TODO: this file!

import {
  createEmployee,
  getEmployee,
  getEmployees,
  updateEmployee,
  deleteEmployee,
} from "#db/queries/employees";

router.get("/", async (req, res) => {
  const employees = await getEmployees();
  res.send(employees);
});

router.post("/", async (req, res) => {
  if (!req.body) return res.status(400).send("Request body is not provided");

  const { name, birthday, salary } = req.body;
  if (!name || !birthday || !salary) {
    return res
      .status(400)
      .send(
        "Missing a required field in body: Must have name, birthday, and salary."
      );
  }
  const employee = await createEmployee({ name, birthday, salary });
  res.status(201).send(employee);
});

router.param("id", async (req, res, next, id) => {
  //regex for positive integer
  if (!/^\d+$/.test(id))
    return res.status(400).send("ID must be a positive integer.");

  //find employee with specified ID
  const employee = await getEmployee(id);
  if (!employee) return res.status(404).send("Employee not found");

  req.employee = employee;
  next();
});

router.get("/:id", (req, res) => {
  res.send(req.employee);
});

router.put("/:id", async (req, res) => {
  if (!req.body) return res.status(400).send("Request must have a body.");

  const { name, birthday, salary } = req.body;
  if (!name || !birthday || !salary) {
    return res
      .status(400)
      .send(
        "Missing a required field in body: Must have name, birthday, and salary."
      );
  }
  const employee = await updateEmployee({
    id: req.employee.id,
    name,
    birthday,
    salary,
  });
  res.send(employee);
});

router.delete("/:id", async (req, res) => {
  await deleteEmployee(req.employee.id);
  res.sendStatus(204);
});
