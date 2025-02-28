import React from 'react'

import { ColumnDef } from "@tanstack/react-table"
import { DeveloperProject } from '@prisma/client'
import { MoreHorizontal, MoreHorizontalIcon, ShareIcon, TrashIcon } from "lucide-react"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuPortal,
    DropdownMenuSeparator,
    DropdownMenuSubContent,
    DropdownMenuSubTrigger,
    DropdownMenuTrigger,
    DropdownMenuSub,
    DropdownMenuLabel
  } from '@/components/ui/dropdown-menu';
  import {
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    useSidebar,
  } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button'
import { SidebarMenuAction } from '@/components/ui/sidebar'
import { ArrowUpDown } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import moment from 'moment';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export type ProjectProps = {
    id: string;
    name: string;
    description?: string;
    isActive: boolean;
    createdAt: Date
}

export const columns: ColumnDef<ProjectProps>[] = [
    // {
    //     id: "select",
    //     header: ({ table }) => (
    //       <Checkbox
    //         checked={
    //           table.getIsAllPageRowsSelected() ||
    //           (table.getIsSomePageRowsSelected() && "indeterminate")
    //         }
    //         onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
    //         aria-label="Select all"
    //       />
    //     ),
    //     cell: ({ row }) => (
    //       <Checkbox
    //         checked={row.getIsSelected()}
    //         onCheckedChange={(value) => row.toggleSelected(!!value)}
    //         aria-label="Select row"
    //       />
    //     ),
    //     enableSorting: false,
    //     enableHiding: false,
    //   },
    {
      accessorKey: "name",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Name
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        )
      },
    },
    {
      accessorKey: "description",
      header: "Description",
    },
    {
        accessorKey: "isActive",
        header: ({ column }) => {
          return (
            <Button
              variant="ghost"
              onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
              Status
              <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
          );
        },
        cell: ({ row }) => {
          const project = row.original;
      
          if (project.isActive === true) {
            return (
              <Badge 
                className="bg-green-100 text-green-800 border border-green-200 rounded-full px-2.5 py-0.5 text-xs font-medium tracking-wide uppercase transition-colors hover:bg-green-50"
              >
                Active
              </Badge>
            );
          }
          return (
            <Badge 
              className="bg-yellow-100 text-yellow-800 border border-yellow-200 rounded-full px-2.5 py-0.5 text-xs font-medium tracking-wide uppercase transition-colors hover:bg-yellow-50"
            >
              Inactive
            </Badge>
          );
        }
      },
      {
        accessorKey: "createdAt",
        header: ({ column }) => {
          return (
            <Button
              variant="ghost"
              onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
              Date Created
              <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
          );
        },
        cell: ({ row }) => {
          const date = row.getValue("createdAt") as Date;
          const relativeTime = moment(date).fromNow(); // e.g., "10 minutes ago"
          const fullDate = moment(date).format("MMM DD, YYYY, hh:mm A"); // e.g., "Feb 28, 2025, 05:01 AM"
          return (
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger className="cursor-default">{fullDate}</TooltipTrigger>
                <TooltipContent>{relativeTime}</TooltipContent>
              </Tooltip>
            </TooltipProvider>
          );
        },
      },
    {
        id: "actions",
        cell: ({ row }) => {
          const project = row.original
     
          return (
            <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem
                onClick={() => navigator.clipboard.writeText(project.id)}
              >
                Copy Project ID
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuSub>
                            <DropdownMenuSubTrigger className="cursor-pointer">
                              <ShareIcon />
                              <span>View</span>
                            </DropdownMenuSubTrigger>
                          </DropdownMenuSub>
              <DropdownMenuItem
                            className="cursor-pointer text-destructive focus:bg-destructive/15 focus:text-destructive dark:text-red-500"
                            //onSelect={() => onDelete(chat.id)}
                          >
                            <TrashIcon />
                            <span>Delete</span>
                          </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          )
        },
      },
  ]