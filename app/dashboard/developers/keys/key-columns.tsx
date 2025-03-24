import React from 'react'

import { ColumnDef } from "@tanstack/react-table"
import { DeveloperProject } from '@prisma/client'
import { Archive, ArrowUpRightIcon, Copy, MoreHorizontal, MoreHorizontalIcon, Settings, ShareIcon, TrashIcon } from "lucide-react"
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
import { toast } from 'sonner';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
  } from '@/components/ui/alert-dialog';
  import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
  } from "@/components/ui/dialog"
import { DialogClose } from '@radix-ui/react-dialog';
import { deleteProjectById, archiveProject, unarchiveProject, getApiUptimeByUserIdAndIdentifier, getTotalApiRequestsByKeyIdentifier } from '@/actions/projects';
import { useGlobalContext } from '@/hooks/useGlobalContext';
import { IconArrowBarToUp } from '@tabler/icons-react';
import { archiveApiKey, deleteApiKey, unarchiveApiKey } from '@/actions/apiKeys';
import { useAuth } from '@clerk/nextjs';
import { formatNumber } from '@/lib/utils';
import { DeveloperKeyProps } from '@/lib/shared/interfaces';

export type KeyProps = {
    id: string;
    name: string;
    description?: string;
    isActive: boolean;
    createdAt: Date;
    environment: string;
    identifier: string;
    totalApiRequests: number;
}

export const columns: ColumnDef<DeveloperKeyProps>[] = [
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
        accessorKey: "environment",
        header: ({ column }) => {
          return (
            <Button
              variant="ghost"
              onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
              Environment
              <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
          );
        },
        cell: ({ row }) => {
          const project = row.original;
      
          if (project.environment === "prod") {
            return (
              <Badge 
                className="bg-indigo-100 text-indigo-800 border border-indigo-200 rounded-full px-2.5 py-0.5 text-xs font-medium tracking-wide uppercase transition-colors hover:bg-indigo-50"
              >
                PRODUCTION
              </Badge>
            );
          }
          return (
            <Badge 
              className="bg-orange-100 text-orange-800 border border-orange-200 rounded-full px-2.5 py-0.5 text-xs font-medium tracking-wide uppercase transition-colors hover:bg-orange-50"
            >
              SANDBOX
            </Badge>
          );
        }
      },
      {
        accessorKey: "project",
        header: ({ column }) => {
          return (
            <Button
              variant="ghost"
              onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
                Assigned Project
              <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
          )
        },
      },
      {
        accessorKey: "totalApiRequests",
        header: ({ column }) => {
          return (
            <Button
              variant="ghost"
              onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
                API Requests
              <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
          );
        },
        cell: ({ row }) =>{
          const project = row.original;

          const totalApiRequests = project.totalApiRequests ?? 0;
        
          return (
            <>
              <span>{formatNumber(totalApiRequests)}</span>
              
            </>
          )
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
          const key = row.original
          const [showDeleteDialog, setShowDeleteDialog] = React.useState(false);
          const [showProjectArchiveDialog, setShowProjectArchiveDialog] = React.useState(false);
          const [showKeyActivateDialog, setShowKeyActivateDialog] = React.useState(false);

          const { fetchApiKeys } = useGlobalContext()
        
          const handleDelete = async() => {
             const deletePromise = deleteApiKey({id: key.id});
                    
          toast.promise(deletePromise, {
            loading: 'Deleting API Key...',
            success: async () => {
              await fetchApiKeys();
        
              setShowDeleteDialog(false);

              return 'API Key deleted successfully.';
            },
            error: 'Failed to delete API Key.',
          });
          setShowDeleteDialog(false); 
        };

        const handleArchiveKey = async() =>{
          const archiveKeyPromise =  archiveApiKey({ id: key.id});
          toast.promise(archiveKeyPromise, {
            loading: 'Archiving API Key...',
            success: async () => {

              await fetchApiKeys();
        
              setShowProjectArchiveDialog(false);

              return 'API Key archived successfully.';
            },
            error: 'Failed to archive API Key.',
          });
          setShowProjectArchiveDialog(false); 
        }

        const handleActivateApiKey = async()=>{
          const activateKeyPromise = unarchiveApiKey({ id: key.id})
          toast.promise(activateKeyPromise,{
            loading: 'Activating API Key...',
            success: async () => {

              await fetchApiKeys();
        
              setShowKeyActivateDialog(false);

              return 'API Key activated successfully.';
            },
            error: 'Failed to activate API Key.',
          });
          setShowKeyActivateDialog(false)
        }

          return (
            <>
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
                onClick={() => {
                    navigator.clipboard.writeText(key.id)
                    toast.success("Api Key ID copied successfully!", {
                        className:"text-white bg-green-500"
                    })
                }}
              >
                <Copy />
                <span>Copy ID</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
              <ArrowUpRightIcon />
              <span>View</span>
              </DropdownMenuItem>
              {
                key.isActive && (
                  <DropdownMenuItem
                  className="cursor-pointer"
                      onClick={() => setShowProjectArchiveDialog(true)}
                    >
                  <Archive  />
                  <span>Archive</span>
              </DropdownMenuItem>
                )
              }
              {
                !key.isActive && (
                  <DropdownMenuItem
                  className="cursor-pointer"
                      onClick={() => setShowKeyActivateDialog(true)}
                    >
                  <Settings  />
                  <span>Activate</span>
              </DropdownMenuItem>
                )
              }
              <DropdownMenuItem
                  className="cursor-pointer text-destructive focus:bg-destructive/15 focus:text-destructive dark:text-red-500"
                  onClick={() => setShowDeleteDialog(true)}
              >
                <TrashIcon />
                <span>Delete</span>
            </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
            <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
                <DialogContent
                    className="sm:max-w-[300px]"
                    onInteractOutside={(e) => e.preventDefault()}
                >
                    <div>
                        <DialogHeader className='mb-2'>
                        <DialogTitle>
                            Confirm API Key Deletion
                        </DialogTitle>
                        <DialogDescription>
                            This action cannot be undone. <span className='font-bold'>This will permanently delete this API Key </span> and affect any existing SDK setup.
                        </DialogDescription>
                    </DialogHeader>
                    
                    <div className="flex flex-row gap-2 justify-between items-center">
                        <div></div>
                                <div className="flex flex-row items-center justify-between gap-2">
                                          <DialogClose asChild>
                                            <Button 
                                              type="button"
                                              variant="secondary" 
                                              className="rounded-md"
                                              //disabled={isPending}
                                              >
                                               Cancel
                                            </Button>
                                          </DialogClose>
                                          <Button 
                                            type="submit"
                                            //disabled={isPending} 
                                            onClick={handleDelete}
                                            className="rounded-md bg-gradient-to-r from-orange-600 to-purple-600 hover:from-purple-600 hover:to-orange-600 text-white hover:text-white"
                                          >
                                            DELETE
                                          </Button>
                                        </div>
                                      </div>
                    </div>
                </DialogContent>
            </Dialog>

            <Dialog open={showProjectArchiveDialog} onOpenChange={setShowProjectArchiveDialog}>
                <DialogContent
                    className="sm:max-w-[300px]"
                    onInteractOutside={(e) => e.preventDefault()}
                >
                    <div>
                        <DialogHeader className='mb-2'>
                        <DialogTitle>Are you absolutely sure?</DialogTitle>
                        <DialogDescription>
                          This action will deactivate this API Key and make it impossible to use on SDK and API calls.
                        </DialogDescription>
                    </DialogHeader>
                    
                    <div className="flex flex-row gap-2 justify-between items-center">
                        <div></div>
                                <div className="flex flex-row items-center justify-between gap-2">
                                          <DialogClose asChild>
                                            <Button 
                                              type="button"
                                              variant="secondary" 
                                              className="rounded-md"
                                              //disabled={isPending}
                                              >
                                               Cancel
                                            </Button>
                                          </DialogClose>
                                          <Button 
                                            type="submit"
                                            //disabled={isPending} 
                                            onClick={handleArchiveKey}
                                            className="rounded-md bg-gradient-to-r from-orange-600 to-purple-600 hover:from-purple-600 hover:to-orange-600 text-white hover:text-white"
                                          >
                                            Archive
                                          </Button>
                                        </div>
                                      </div>
                    </div>
                </DialogContent>
            </Dialog>

            <Dialog open={showKeyActivateDialog} onOpenChange={setShowKeyActivateDialog}>
                <DialogContent
                    className="sm:max-w-[300px]"
                    onInteractOutside={(e) => e.preventDefault()}
                >
                    <div>
                        <DialogHeader className='mb-2'>
                        <DialogTitle>Confirm API Key Activation</DialogTitle>
                        <DialogDescription>
                          This action will activate the API Key and make it available for use.
                        </DialogDescription>
                    </DialogHeader>
                    
                    <div className="flex flex-row gap-2 justify-between items-center">
                        <div></div>
                                <div className="flex flex-row items-center justify-between gap-2">
                                          <DialogClose asChild>
                                            <Button 
                                              type="button"
                                              variant="secondary" 
                                              className="rounded-md"
                                              //disabled={isPending}
                                              >
                                               Cancel
                                            </Button>
                                          </DialogClose>
                                          <Button 
                                            type="submit"
                                            //disabled={isPending} 
                                            onClick={handleActivateApiKey}
                                            className="rounded-md bg-gradient-to-r from-orange-600 to-purple-600 hover:from-purple-600 hover:to-orange-600 text-white hover:text-white"
                                          >
                                            Activate
                                          </Button>
                                        </div>
                                      </div>
                    </div>
                </DialogContent>
            </Dialog>
    </>
          )
        },
      },
  ]