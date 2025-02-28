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

export function ProjectShimmerLoader(){
    return (
        <>
        <Card className='p-4'>
        <CardHeader>
            <div className="space-y-2">
            {/* Title shimmer */}
            <div className="h-6 w-1/4 rounded-md bg-gray-200 shimmer" />
            {/* Description shimmer */}
            <div className="h-4 w-1/3 rounded-md bg-gray-200 shimmer" />
            </div>
        </CardHeader>
        <CardContent>
            {/* Filter row shimmer */}
            <div className="flex items-center py-4 gap-2">
            <div className="h-6 w-1/4 rounded-md bg-gray-200 shimmer" />
            <div className="h-6 w-24 rounded-md bg-gray-200 shimmer ml-auto" />
            </div>

            {/* Table shimmer */}
            <div className="rounded-md border">
            <div className="space-y-2 p-4">
                {/* Table header shimmer */}
                <div className="flex gap-2 justify-between items-center">
                <div className="h-5 w-24 rounded-md bg-gray-200 shimmer" />
                <div className="h-5 w-24 rounded-md bg-gray-200 shimmer" />
                <div className="h-5 w-24 rounded-md bg-gray-200 shimmer" />
                <div className="h-5 w-24 rounded-md bg-gray-200 shimmer" />
                <div className="h-5 w-24 rounded-md bg-gray-200 shimmer" />
                </div>
                
                {/* Table rows shimmer */}
                {[...Array(5)].map((_, index) => (
                <div key={index} className="flex gap-2 justify-between">
                    <div className="h-10 w-1/4 rounded-md bg-gray-200 shimmer" />
                    <div className="h-10 w-1/4 rounded-md bg-gray-200 shimmer" />
                    <div className="h-10 w-1/4 rounded-md bg-gray-200 shimmer" />
                    <div className="h-10 w-1/4 rounded-md bg-gray-200 shimmer" />
                    <div className="h-4 w-6 rounded-md bg-gray-200 shimmer" />
                </div>
                ))}
            </div>
            </div>

            {/* Pagination shimmer */}
            <div className="flex items-center justify-end space-x-2 py-4">
            <div className="h-8 w-20 rounded-md bg-gray-200 shimmer" />
            <div className="h-8 w-20 rounded-md bg-gray-200 shimmer" />
            </div>
        </CardContent>
        </Card>
        </>
    )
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
                <CardTitle>My Projects</CardTitle>
                <CardDescription>A list of all your projects, both active and archived.</CardDescription>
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
                className="pl-8 max-w-sm" // Added padding-left to prevent text overlap with icon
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