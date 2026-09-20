import { Router, Request, Response } from "express";
import { loadEmployees, saveEmployees } from "../utils/employeeFile";
import { calcDistance } from "../utils/distance";
import { Employee, EnterRequest } from "../types/types";

const enterRouter = Router();

// 顔認証の距離閾値（適宜調整）
const THRESHOLD = 0.6;

enterRouter.post("/enter", (req: Request<{}, {}, EnterRequest>, res: Response) => {
  const { descriptor } = req.body;

  if (!descriptor || !Array.isArray(descriptor)) {
    return res.status(400).json({ error: "Descriptor is required" });
  }

  const employees: Employee[] = loadEmployees();

  // 全社員との距離を計算
  let bestMatch: Employee | null = null;
  let bestDistance = Infinity;

  for (const emp of employees) {
    const distance = calcDistance(descriptor, emp.descriptor);

    if (distance < bestDistance) {
      bestDistance = distance;
      bestMatch = emp;
    }
  }

  // 閾値判定
  if (!bestMatch || bestDistance > THRESHOLD) {
    return res.status(404).json({ error: "No matching employee found" });
  }

  // ★ すでに IN の場合は入室させない
if (bestMatch.status === "IN") {
  return res.status(400).json({ error: "Employee is already IN" });
}

  // 入室処理
  bestMatch.status = "IN";
  bestMatch.lastUpdate = new Date().toISOString();

  saveEmployees(employees);

  return res.json({
    message: "Employee entered",
    employee: bestMatch,
    distance: bestDistance
  });
});

export default enterRouter;
