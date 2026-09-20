import { Router, Request, Response } from "express";
import { loadEmployees,saveEmployees } from "../utils/employeeFile";
import { Employee } from "../types/types";

const employeesRouter = Router();

employeesRouter.get("/employees", (req: Request, res: Response) => {
  const { name } = req.query;
  const employees: Employee[] = loadEmployees();

  if (name) {
    const filtered = employees.filter(emp =>
      emp.name.includes(String(name))
    );
    return res.json(filtered);
  }

  return res.json(employees);
});

employeesRouter.delete("/employees/:id", (req: Request, res: Response) => {
  const { id } = req.params;

  const employees = loadEmployees();
  const exists = employees.some(emp => emp.id === id);

  if (!exists) {
    return res.status(404).json({ error: "Employee not found" });
  }

  const updated = employees.filter(emp => emp.id !== id);
  saveEmployees(updated);

  return res.json({ message: "Employee deleted", id });
});

employeesRouter.put("/employees/:id", (req: Request, res: Response) => {
  const { id } = req.params;
  const { name, descriptor } = req.body;

  const employees = loadEmployees();
  const employee = employees.find(emp => emp.id === id);

  if (!employee) {
    return res.status(404).json({ error: "Employee not found" });
  }

  if (name) employee.name = name;
  if (descriptor && Array.isArray(descriptor)) {
    employee.descriptor = descriptor;
  }

  employee.lastUpdate = new Date().toISOString();

  saveEmployees(employees);

  return res.json({
    message: "Employee updated",
    employee
  });
});

export default employeesRouter;