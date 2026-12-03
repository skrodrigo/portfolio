import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import {
  IconArrowUpRight,
  IconBrandAndroid,
  IconBrandApple,
  IconBrandFigma,
  IconBrandGithub,
  IconBrandGooglePlay,
  IconDownload,
} from '@/components/ui/material-icons'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import type { Project } from '../types/interfaces'
import { useI18n } from './language-provider'

export default function ProjectCard({ project }: { project: Project }) {
  const { t } = useI18n()

  return (
    <Card className="flex h-full w-full flex-col overflow-hidden rounded-none border-0 bg-transparent shadow-none transition-colors">
      <div className="relative w-full h-48 overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          quality={100}
          priority
          layout="fill"
          objectFit="cover"
          className="rounded-t-none"
        />
      </div>
      <CardContent className="p-4 flex-grow flex flex-col justify-between space-y-4">
        <div>
          <h3 className="font-medium text-lg text-foreground mb-2">
            {project.title}
          </h3>
          <p className="text-sm text-muted-foreground">{project.description}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {project.technologies.map(tech => (
            <Badge
              key={tech}
              variant="secondary"
              className={project.colorBadge}
            >
              {tech}
            </Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex flex-wrap pt-2 pl-4 gap-2 justify-start">
        {project?.LandingPage && (
          <Link
            href={project.LandingPage}
            target="_blank"
            rel="noopener noreferrer"
            className="flex justify-center items-center bg-primary text-primary-foreground px-3 py-1 text-xs rounded-none font-semibold hover:opacity-90 transition-opacity"
          >
            {t.project.landingPage}
            <IconArrowUpRight className="ml-1.5 size-3.5" />
          </Link>
        )}
        {project?.Dashboard && (
          <Link
            href={project.Dashboard}
            target="_blank"
            rel="noopener noreferrer"
            className="flex justify-center items-center bg-primary text-primary-foreground px-3 py-1 text-xs rounded-none font-semibold hover:opacity-90 transition-opacity"
          >
            {t.project.dashboard}
            <IconArrowUpRight className="ml-1.5 size-3.5" />
          </Link>
        )}
        {project?.appStoreUrl && (
          <Link
            href={project.appStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex justify-center items-center bg-primary text-primary-foreground px-3 py-1 text-xs rounded-none font-semibold hover:opacity-90 transition-opacity"
          >
            <IconBrandApple className="h-3.5 w-3.5 mr-1.5" />
            {t.project.appStore}
            <IconArrowUpRight className="ml-1.5 size-3.5" />
          </Link>
        )}
        {project?.playStoreUrl && (
          <Link
            href={project.playStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex justify-center items-center bg-primary text-primary-foreground px-3 py-1 text-xs rounded-none font-semibold hover:opacity-90 transition-opacity"
          >
            <IconBrandGooglePlay className="h-3.5 w-3.5 mr-1.5" />
            {t.project.playStore}
            <IconArrowUpRight className="ml-1.5 size-3.5" />
          </Link>
        )}
        {project?.androidTestersUrl && (
          <Link
            href={project.androidTestersUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex justify-center items-center bg-primary text-primary-foreground px-3 py-1 text-xs rounded-none font-semibold hover:opacity-90 transition-opacity"
          >
            <IconBrandAndroid className="h-3.5 w-3.5 mr-1.5" />
            {t.project.androidTesters}
            <IconArrowUpRight className="ml-1.5 size-3.5" />
          </Link>
        )}
        {project?.linkGithub && (
          <Link
            href={project.linkGithub}
            target="_blank"
            rel="noopener noreferrer"
            className="flex justify-center items-center bg-primary text-primary-foreground px-3 py-1 text-xs rounded-none font-semibold hover:opacity-90 transition-opacity"
          >
            <IconBrandGithub className="h-4 w-4 mr-2" />
            {t.project.github}
            <IconArrowUpRight className="ml-1.5 size-3.5" />
          </Link>
        )}
        {project?.linkFigma && (
          <Link
            href={project.linkFigma}
            target="_blank"
            rel="noopener noreferrer"
            className="flex justify-center items-center bg-primary text-primary-foreground px-3 py-1 text-xs rounded-none font-semibold hover:opacity-90 transition-opacity"
          >
            <IconBrandFigma className="h-4 w-4 mr-2" />
            {t.project.figma}
            <IconArrowUpRight className="ml-1.5 size-3.5" />
          </Link>
        )}
        {project?.downloadLink && (
          <Link
            href={project.downloadLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex justify-center items-center bg-primary text-primary-foreground px-3 py-1 text-xs rounded-none font-semibold hover:opacity-90 transition-opacity"
          >
            <IconDownload className="h-4 w-4 mr-2" />
            {t.project.download}
            <IconArrowUpRight className="ml-1.5 size-3.5" />
          </Link>
        )}
      </CardFooter>
    </Card>
  )
}
