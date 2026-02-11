"use client";

import * as React from "react";
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  getPaginationRowModel,
  useReactTable,
  SortingState,
  ColumnFiltersState,
  PaginationState,
} from "@tanstack/react-table";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import type { BlogRow } from "./types";
import { blogColumns } from "./columns";

const demoData: BlogRow[] = [
  {
    id: "1",
    imageUrl: "https://picsum.photos/seed/1/120/80",
    category: "مواقع إلكترونية",
    title: "أسباب فشل التطبيقات رغم قوة فكرتها",
    active: true,
    createdAt: "2026-02-09",
  },
  {
    id: "2",
    imageUrl: "https://picsum.photos/seed/2/120/80",
    category: "مواقع إلكترونية",
    title: "أهمية المواقع والتطبيقات للأعمال: لماذا أصبح الويب عنصرًا أساسيًا؟",
    active: false,
    createdAt: "2026-02-05",
  },
  {
    id: "3",
    imageUrl: "https://picsum.photos/seed/3/120/80",
    category: "متاجر إلكترونية",
    title: "التسويق الإلكتروني ونمو الأعمال: كيف تختار الطريق الصح؟",
    active: true,
    createdAt: "2026-02-01",
  },
  {
    id: "4",
    imageUrl: "https://picsum.photos/seed/4/120/80",
    category: "مواقع إلكترونية",
    title: "التقنيات الحديثة في البرمجة: الذكاء الاصطناعي وتأثيره على الأعمال",
    active: true,
    createdAt: "2026-01-28",
  },
  {
    id: "5",
    imageUrl: "https://picsum.photos/seed/5/120/80",
    category: "مواقع إلكترونية",
    title: "خدماتنا البرمجية بالتفصيل: كيف تختار أفضل شركة؟",
    active: false,
    createdAt: "2026-01-20",
  },
  {
    id: "6",
    imageUrl: "https://picsum.photos/seed/6/120/80",
    category: "متاجر إلكترونية",
    title: "خطة واضحة للتسويق الإلكتروني: أفضل طرق تحقق نمو حقيقي",
    active: true,
    createdAt: "2026-01-15",
  },
  {
    id: "7",
    imageUrl: "https://picsum.photos/seed/7/120/80",
    category: "مواقع إلكترونية",
    title: "التحول الرقمي: كيف يعيد تشكيل مستقبل الأعمال؟",
    active: true,
    createdAt: "2026-01-10",
  },
];

function getPageButtons(pageCount: number, current: number) {
  // أزرار صفحات لطيفة: أول/آخر + حوالين الصفحة الحالية
  const max = 7;
  if (pageCount <= max) return Array.from({ length: pageCount }, (_, i) => i);

  const pages = new Set<number>();
  pages.add(0);
  pages.add(pageCount - 1);

  for (let i = current - 2; i <= current + 2; i++) {
    if (i > 0 && i < pageCount - 1) pages.add(i);
  }

  return Array.from(pages).sort((a, b) => a - b);
}

export function BlogsTable({ data = demoData }: { data?: BlogRow[] }) {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    [],
  );
  const [pagination, setPagination] = React.useState<PaginationState>({
    pageIndex: 0,
    pageSize: 5,
  });

  const table = useReactTable({
    data,
    columns: blogColumns,
    state: { sorting, columnFilters, pagination },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  const pageCount = table.getPageCount();
  const pageIndex = table.getState().pagination.pageIndex;
  const pageButtons = getPageButtons(pageCount, pageIndex);

  return (
    <div className="w-full space-y-4">
      {/* Toolbar */}
      <div className="flex items-center gap-3">
        <Input
          className="max-w-sm"
          placeholder="ابحث في العنوان..."
          value={(table.getColumn("title")?.getFilterValue() as string) ?? ""}
          onChange={(e) => {
            table.getColumn("title")?.setFilterValue(e.target.value);
            table.setPageIndex(0);
          }}
        />
      </div>

      {/* Table */}
      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((hg) => (
              <TableRow key={hg.id}>
                {hg.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    style={{ width: header.getSize() }}
                    className="whitespace-nowrap"
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>

          <TableBody>
            {table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() ? "selected" : undefined}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id} className="align-middle">
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={blogColumns.length}
                  className="h-24 text-center"
                >
                  مفيش بيانات
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">

        <div className="flex flex-wrap items-center gap-2">
          {/* Page Size */}
          <div className="flex items-center gap-2">
            <Select
              value={String(table.getState().pagination.pageSize)}
              onValueChange={(v) => {
                table.setPageSize(Number(v));
                table.setPageIndex(0);
              }}
            >
              <SelectTrigger className="w-[90px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {[5, 10, 20, 50].map((n) => (
                  <SelectItem key={n} value={String(n)}>
                    {n}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Button
            variant="outline"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            السابق
          </Button>

          <div className="flex items-center gap-1">
            {pageButtons.map((p, idx) => {
              const prev = pageButtons[idx - 1];
              const showDots = idx > 0 && prev !== undefined && p - prev > 1;

              return (
                <React.Fragment key={p}>
                  {showDots ? (
                    <span className="px-2 text-muted-foreground">…</span>
                  ) : null}

                  <Button
                    variant={p === pageIndex ? "default" : "outline"}
                    className="h-9 w-9 p-0"
                    onClick={() => table.setPageIndex(p)}
                  >
                    {p + 1}
                  </Button>
                </React.Fragment>
              );
            })}
          </div>

          <Button
            variant="outline"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            التالي
          </Button>
        </div>
      </div>
    </div>
  );
}
