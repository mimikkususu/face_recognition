import { Router, Request, Response } from "express";
import { loadEmployees, saveEmployees } from "../utils/employeeFile";
import { calcDistance } from "../utils/distance";
import { Employee, ExitRequest } from "../types/types";

const exitRouter = Router();

// 顔認証の距離閾値（enter と同じ値でOK）
const THRESHOLD = 0.6;

exitRouter.post("/exit", (req: Request<{}, {}, ExitRequest>, res: Response) => {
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

  // ★ すでに OUT の場合は退室させない
if (bestMatch.status === "OUT") {
  return res.status(400).json({ error: "Employee is already OUT" });
}

  // 退室処理
  bestMatch.status = "OUT";
  bestMatch.lastUpdate = new Date().toISOString();

  saveEmployees(employees);

  return res.json({
    message: "Employee exited",
    employee: bestMatch,
    distance: bestDistance
  });
});

export default exitRouter;
