"use client"

import { useGlobalContext } from '@/hooks/useGlobalContext';
import React from 'react'
import { ApiKeyShimmerLoader } from './key-datatable';
import { columns } from './key-columns';
import ApiKeysComponent from './api-keys';

function ApiKeyList() {
    const { developerkeys, isDataLoaded } = useGlobalContext();
    console.log(`DEVELOPER KEYS ${developerkeys}`);

    if(!isDataLoaded.developerKeys){
        return <ApiKeyShimmerLoader />
    }

  return (
    <ApiKeysComponent keys={developerkeys} columns={columns} />
  )
}

export default ApiKeyList