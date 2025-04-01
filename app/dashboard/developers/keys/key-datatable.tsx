"use client"

import React from 'react';

import {
    ColumnDef,
    flexRender,
    SortingState,
    ColumnFiltersState,
    VisibilityState,
    getCoreRowModel,
    useReactTable,
    getPaginationRowModel,
    getSortedRowModel,
    getFilteredRowModel,
  } from "@tanstack/react-table"
   
  import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuTrigger,
  } from "@/components/ui/dropdown-menu"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useGlobalContext } from '@/hooks/useGlobalContext';
import { Search } from 'lucide-react';

interface DataTableProps<TData, TValue> {
    columns: ColumnDef<TData, TValue>[]
    data: TData[]
  }

  export function ApiKeyShimmerLoader() {
    return (
      <Card className="p-6 bg-white dark:bg-black shadow-lg rounded-xl border border-gray-100/50 dark:border-gray-800">
        <CardHeader className="pb-4">
          <div className="space-y-3">
            {/* Title shimmer */}
            <div className="h-7 w-1/5 bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 rounded-lg animate-shimmer" />
            {/* Description shimmer */}
            <div className="h-4 w-1/3 bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 rounded-lg animate-shimmer" />
          </div>
        </CardHeader>
        <CardContent>
          {/* Filter row shimmer */}
          <div className="flex items-center py-5 gap-3">
            <div className="relative w-64">
              <div className="absolute left-2 top-1/2 h-4 w-4 bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 rounded-full animate-shimmer -translate-y-1/2" />
              <div className="h-9 w-full pl-8 bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 rounded-md animate-shimmer" />
            </div>
            <div className="h-9 w-28 bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 rounded-md animate-shimmer ml-auto" />
          </div>
  
          {/* Table shimmer */}
          <div className="rounded-lg border border-gray-100 dark:border-gray-800 bg-gray-100/50 dark:bg-gray-900/50 overflow-hidden">
            <div className="p-4 space-y-3">
              {/* Table header shimmer - aligned to start, full width */}
              <div className="flex gap-4 w-full">
                {[...Array(5)].map((_, index) => (
                  <div
                    key={index}
                    className="h-5 flex-1 bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 rounded-md animate-shimmer"
                  />
                ))}
              </div>
              
              {/* Table rows shimmer - full width */}
              {[...Array(5)].map((_, index) => (
                <div key={index} className="flex gap-4 w-full">
                  <div className="h-10 flex-1 bg-gradient-to-r  from-gray-100 via-gray-200 to-gray-100  dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 rounded-md animate-shimmer" />
                  <div className="h-10 flex-1 bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 rounded-md animate-shimmer" />
                  <div className="h-10 flex-1 bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 rounded-md animate-shimmer" />
                  <div className="h-10 flex-1 bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 rounded-md animate-shimmer" />
                  <div className="h-10 w-16 bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 rounded-md animate-shimmer" />
                </div>
              ))}
            </div>
          </div>
  
          {/* Pagination shimmer */}
          <div className="flex items-center justify-end gap-3 py-5">
            <div className="h-9 w-24 bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 rounded-md animate-shimmer" />
            <div className="h-9 w-24 bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 rounded-md animate-shimmer" />
          </div>
        </CardContent>
      </Card>
    );
  }

export function DataTable<TData, TValue>({
    columns,
    data,
  }: DataTableProps<TData, TValue>) {
    const [sorting, setSorting] = React.useState<SortingState>([])
    const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])
    const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({})
    const [rowSelection, setRowSelection] = React.useState({})
    const { isDataLoaded } = useGlobalContext()

    const table = useReactTable({
      data,
      columns,
      getCoreRowModel: getCoreRowModel(),
      getPaginationRowModel: getPaginationRowModel(),
      onSortingChange: setSorting,
      getSortedRowModel: getSortedRowModel(),
      onColumnFiltersChange: setColumnFilters,
      getFilteredRowModel: getFilteredRowModel(),
      onColumnVisibilityChange: setColumnVisibility,
      onRowSelectionChange: setRowSelection,
      state: {
        sorting,
        columnFilters,
        columnVisibility,
        rowSelection,
     },
    })
    
    return (
        <Card className=''>
            <CardHeader>
                <CardTitle>My API Keys</CardTitle>
                <CardDescription>
                    A list of all your API Keys, both active and archived.
                </CardDescription>
            </CardHeader>
            <CardContent>
            <div className="flex items-center py-4 gap-2 sm:gap-0">
            <div className="relative max-w-sm">
            <Search className="absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
            <Input
                placeholder="Search by name..."
                value={(table.getColumn("name")?.getFilterValue() as string) ?? ""}
                onChange={(event) =>
                table.getColumn("name")?.setFilterValue(event.target.value)
                }
                className="pl-8 max-w-sm" 
            />
            </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="ml-auto">
              Filter Columns
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {table
              .getAllColumns()
              .filter(
                (column) => column.getCanHide()
              )
              .map((column) => {
                return (
                  <DropdownMenuCheckboxItem
                    key={column.id}
                    className="capitalize"
                    checked={column.getIsVisible()}
                    onCheckedChange={(value) =>
                      column.toggleVisibility(!!value)
                    }
                  >
                    {column.id}
                  </DropdownMenuCheckboxItem>
                )
              })}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
             
      <div className="rounded-md border ">
                    <Table>
                    <TableHeader>
                        {table.getHeaderGroups().map((headerGroup) => (
                        <TableRow key={headerGroup.id}>
                            {headerGroup.headers.map((header) => {
                            return (
                                <TableHead key={header.id}>
                                {header.isPlaceholder
                                    ? null
                                    : flexRender(
                                        header.column.columnDef.header,
                                        header.getContext()
                                    )}
                                </TableHead>
                            )
                            })}
                        </TableRow>
                        ))}
                    </TableHeader>
                    <TableBody>
                        {table.getRowModel().rows?.length ? (
                        table.getRowModel().rows.map((row) => (
                            <TableRow
                            key={row.id}
                            data-state={row.getIsSelected() && "selected"}
                            >
                            {row.getVisibleCells().map((cell) => (
                                <TableCell key={cell.id}>
                                {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                </TableCell>
                            ))}
                            </TableRow>
                        ))
                        ) : (
                        <TableRow>
                            <TableCell colSpan={columns.length} className="h-24 text-center">
                            No results.
                            </TableCell>
                        </TableRow>
                        )}
                    </TableBody>
                    </Table>
                </div>
                <div className="flex items-center justify-end space-x-2 py-4">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => table.previousPage()}
                        disabled={!table.getCanPreviousPage()}
                    >
                        Previous
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => table.nextPage()}
                        disabled={!table.getCanNextPage()}
                    >
                        Next
                    </Button>
      </div>
            </CardContent>

        </Card>
      
    )
  }