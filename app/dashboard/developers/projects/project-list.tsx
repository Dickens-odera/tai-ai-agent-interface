"use client"

import React from 'react'
import { columns } from "./columns"
import Projects from './projects'
import { useGlobalContext } from '@/hooks/useGlobalContext'
import { ProjectShimmerLoader } from './data-table'

export default function ProjectList() {
    const { developerProjects, isDataLoaded } = useGlobalContext();

    if(!isDataLoaded.projects){
        return <ProjectShimmerLoader />
    }

  return (
    <Projects columns={columns} projects={developerProjects}/>
  )
}