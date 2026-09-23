import fs from "fs";
import path from "path";
import { Employee } from "../types/types";
import { encrypt, decrypt } from "./encryption";

const FILE_PATH = path.join(__dirname,"../..","data", "employees.json");

// 復号して読み込む
export const loadEmployees = (): Employee[] => {
  if (!fs.existsSync(FILE_PATH)) {
    return [];
  }

  const encrypted = fs.readFileSync(FILE_PATH, "utf8");

  // 空ファイル対策
  if (!encrypted.trim()) {
    return [];
  }

  try {
    const decrypted = decrypt(encrypted);
    return JSON.parse(decrypted);
  } catch (err) {
    console.error("Failed to decrypt employees.json:", err);
    return [];
  }
};

// 暗号化して保存する
export const saveEmployees = (employees: Employee[]) => {
  const json = JSON.stringify(employees, null, 2);
  const encrypted = encrypt(json);
  fs.writeFileSync(FILE_PATH, encrypted, "utf8");
};
