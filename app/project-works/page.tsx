import React from 'react';
import ProjectWorksClient from '@/components/project/ProjectWorksClient';
import { getProjects } from '@/lib/content';

export default function ProjectWorksPage() {
  const projects = getProjects();
  return <ProjectWorksClient projects={projects} />;
}
