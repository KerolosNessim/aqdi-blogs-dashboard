"use client";

import * as React from "react";
import { ColumnDef } from "@tanstack/react-table";

import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import type { BlogRow } from "./types";
import Link from "next/link";
import { Eye, Pencil } from "lucide-react";
import { Column } from "@tanstack/react-table";

function SortHeader({ title, column }: { title: string; column: Column<BlogRow, unknown> }) {
  const sorted = column.getIsSorted() as false | "asc" | "desc";
  const icon = sorted === "asc" ? "↑" : sorted === "desc" ? "↓" : "⇅";

  return (
    <Button
      type="button"
      variant="ghost"
      className="p-0 hover:bg-transparent"
      onClick={() => column.toggleSorting(sorted === "asc")}
    >
      {title}
      <span className="ms-2 text-muted-foreground">{icon}</span>
    </Button>
  );
}

export const blogColumns: ColumnDef<BlogRow>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected()}
        onCheckedChange={(v) => table.toggleAllPageRowsSelected(!!v)}
        aria-label="select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(v) => row.toggleSelected(!!v)}
        aria-label="select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
    size: 40,
  },
  {
    accessorKey: "imageUrl",
    header: "الصورة",
    cell: ({ row }) => {
      const url = row.original.imageUrl;
      return (
        <div className="h-10 w-16 overflow-hidden rounded-md border bg-muted">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={url} alt="" className="h-full w-full object-cover" />
        </div>
      );
    },
    enableSorting: false,
    size: 110,
  },
  {
    accessorKey: "category",
    header: ({ column }) => <SortHeader title="القسم" column={column} />,
    cell: ({ getValue }) => (
      <span className="whitespace-nowrap">{String(getValue())}</span>
    ),
    enableSorting: true,
    size: 180,
    sortingFn: "alphanumeric",
  },
  {
    accessorKey: "title",
    header: ({ column }) => <SortHeader title="العنوان" column={column} />,
    cell: ({ getValue }) => (
      <div className="max-w-[640px] truncate">{String(getValue())}</div>
    ),
    enableSorting: true,
    size: 560,
    sortingFn: "alphanumeric",
  },
  {
    accessorKey: "createdAt",
    header: ({ column }) => <SortHeader title="التاريخ" column={column} />,
    cell: ({ getValue }) => (
      <span className="whitespace-nowrap">{String(getValue())}</span>
    ),
    enableSorting: true,
    size: 140,
    sortingFn: (rowA, rowB, id) => {
      const a = new Date(rowA.getValue<string>(id)).getTime();
      const b = new Date(rowB.getValue<string>(id)).getTime();
      return a === b ? 0 : a > b ? 1 : -1;
    },
  },
  {
    accessorKey: "active",
    header: ({ column }) => <SortHeader title="نشط" column={column} />,
    cell: ({ row }) => (
      <Switch
        checked={row.original.active}
        onCheckedChange={(checked) => {
          // TODO: api call
          row.original.active = checked;
        }}
      />
    ),
    enableSorting: true,
    size: 90,
    sortingFn: (rowA, rowB, id) => {
      const a = rowA.getValue<boolean>(id) ? 1 : 0;
      const b = rowB.getValue<boolean>(id) ? 1 : 0;
      return a - b;
    },
  },
  {
    id: "actions",
    header: "",
    cell: ({ row }) => (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost">⋯</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem
            asChild
          >
            <Link href={`/dashboard/add-blog`}>
              <Eye />
              عرض
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem
          asChild
          >
            <Link href={`/dashboard/add-blog`}>
              <Pencil />
              تعديل
            </Link>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    ),
    enableSorting: false,
    size: 60,
  },
];
