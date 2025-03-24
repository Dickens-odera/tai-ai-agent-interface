//"use client"

import React from 'react'
import { DataTable } from './key-datatable'

function ApiKeysComponent({ keys, columns }: { keys: any, columns: any}) {
  return (
       <div className="container mx-auto ">
            <DataTable columns={columns} data={keys} />
        </div>
  )
}

export default ApiKeysComponent