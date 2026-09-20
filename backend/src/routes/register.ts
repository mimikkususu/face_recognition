import { Router, Request, Response } from "express";
import { loadEmployees, saveEmployees } from "../utils/employeeFile";
import { Employee, RegisterRequest } from "../types/types";

const registerRouter = Router();

registerRouter.post(
  "/register",
  (req: Request<{}, {}, RegisterRequest>, res: Response) => {
    const { id, name, descriptor } = req.body;

    // 入力チェック
    if (!id || !name || !descriptor) {
      return res.status(400).json({ error: "Missing fields" });
    }

    if (!Array.isArray(descriptor)) {
      return res.status(400).json({ error: "Descriptor must be an array" });
    }

    const employees: Employee[] = loadEmployees();

    // ID 重複チェック
    if (employees.some((emp) => emp.id === id)) {
      return res.status(409).json({ error: "Employee already exists" });
    }

    // 新規社員データ作成
    const newEmployee: Employee = {
      id,
      name,
      descriptor,
      status: "OUT",
      lastUpdate: new Date().toISOString(),
    };

    employees.push(newEmployee);
    saveEmployees(employees);

    return res.json({
      message: "Employee registered",
      employee: newEmployee,
    });
  }
);

export default registerRouter;
