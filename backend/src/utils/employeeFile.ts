import fs from "fs";
import path from "path";
import { Employee } from "../types/types";

const DATA_FILE = path.join(__dirname, "../../employees.json");

export function loadEmployees(): Employee[] {
  const data = fs.readFileSync(DATA_FILE, "utf-8");
  return JSON.parse(data);
}

export function saveEmployees(employees: Employee[]): void {
  fs.writeFileSync(DATA_FILE, JSON.stringify(employees, null, 2));
}
