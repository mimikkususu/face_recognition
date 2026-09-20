export interface Employee {
  id: string;
  name: string;
  descriptor: number[];
  status: "IN" | "OUT";
  lastUpdate: string;
}

export interface EnterRequest {
  descriptor: number[];
}

export interface ExitRequest {
  descriptor: number[];
}

export interface RegisterRequest {
  id: string;
  name: string;
  descriptor: number[];
}
