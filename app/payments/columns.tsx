"use client";

import { ColumnDef } from "@tanstack/react-table";
export type Transaction = {
  id: number;
  amount: number;
  status: "pending" | "completed" | "failed";
  username: string;
  email: string;
};
export const columns: ColumnDef<Transaction>[] = [
  {
    accessorKey: "username",
    header: "Users",
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "status",
    header: "Status",
  },
  {
    accessorKey: "amount",
    header: "Amount",
  },
];
