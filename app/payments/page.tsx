import React from "react";
import { columns, Transaction } from "./columns";
import { DataTable } from "./data-table";

const getData = async (): Promise<Transaction[]> => {
  return [
    {
      id: 1,
      amount: 1250,
      status: "completed",
      username: "Emma Johnson",
      email: "emma.johnson@example.com",
    },
    {
      id: 2,
      amount: 890,
      status: "pending",
      username: "Liam Carter",
      email: "liam.carter@example.com",
    },
    {
      id: 3,
      amount: 2130,
      status: "failed",
      username: "Olivia Smith",
      email: "olivia.smith@example.com",
    },
    {
      id: 4,
      amount: 1450,
      status: "completed",
      username: "Noah Davis",
      email: "noah.davis@example.com",
    },
    {
      id: 5,
      amount: 1760,
      status: "pending",
      username: "Ava Martinez",
      email: "ava.martinez@example.com",
    },
    {
      id: 6,
      amount: 980,
      status: "completed",
      username: "Sophia Taylor",
      email: "sophia.taylor@example.com",
    },
    {
      id: 7,
      amount: 2520,
      status: "failed",
      username: "James Wilson",
      email: "james.wilson@example.com",
    },
    {
      id: 8,
      amount: 3190,
      status: "completed",
      username: "Mia Brown",
      email: "mia.brown@example.com",
    },
    {
      id: 9,
      amount: 1870,
      status: "pending",
      username: "Benjamin Clark",
      email: "benjamin.clark@example.com",
    },
    {
      id: 10,
      amount: 2650,
      status: "completed",
      username: "Charlotte Lewis",
      email: "charlotte.lewis@example.com",
    },
  ];
};

const PaymentPage = async () => {
  const data = await getData();
  return (
    <div>
      <div className="mb-8 px-4 py-2 bg-secondary rounded-md">
        <h1 className="font-semibold">All Payments</h1>
      </div>
      <DataTable columns={columns} data={data} />
    </div>
  );
};

export default PaymentPage;
