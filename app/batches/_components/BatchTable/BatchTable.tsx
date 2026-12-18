"use client";
import { ColumnDef } from "@tanstack/react-table";
import { Header } from "@/components/DataTable/Header";
import Link from "next/link";
import slugify from "@/lib/slugify";

import React, { use } from "react";
import { DataTable } from "@/components/DataTable";
import { BatchType } from "@/types/Brewery";
export const columns: ColumnDef<BatchType>[] = [
  {
    accessorKey: "id",
    header: Header<BatchType>,
    size: 240,
    cell: ({ getValue }) => (
      <Link
        className="hover:underline w-8"
        prefetch={false}
        href={`/batches/${getValue<string>() || ""}`}
      >
        {getValue<string>()}
      </Link>
    ),
  },
  {
    accessorKey: "startDate",
    header: Header<BatchType>,
    cell: ({ getValue }) => <span>{getValue<string>()}</span>,
  },
];
export function BatchTable({ src }: { src: Promise<BatchType[]> }) {
  "use no memo";
  const data = use(src);
  console.log(src, data);
  return (
    <div>
      <div className="relative overflow-auto min-h-20">
        <DataTable data={data} columns={columns} />
      </div>
    </div>
  );
}
export default BatchTable;
