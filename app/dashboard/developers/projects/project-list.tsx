"use client"

import React from 'react'
import { columns } from "./columns"
import Projects from './projects'
import { useGlobalContext } from '@/hooks/useGlobalContext'

export default function ProjectList() {
    const { developerProjects, isDataLoaded } = useGlobalContext();

    if(!isDataLoaded.projects){
        return <div>Loading...</div>
    }

  return (
    <Projects columns={columns} projects={developerProjects}/>
  )
}