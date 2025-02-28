"use client"

import React from 'react'
import { DataTable } from './data-table'

function Projects({ projects, columns }: { projects: any, columns: any}) {
  return (
   <div className="container mx-auto ">
         <DataTable columns={columns} data={projects} />
    </div>
  )
}

export default Projects