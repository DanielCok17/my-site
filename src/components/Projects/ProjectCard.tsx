'use client'

import { Project } from '@/lib/types'
import { PreviewIcon, GithubIcon } from '../../utils/icons'

interface ProjectCardProps {
  data: Project
  t?: any
}

const ProjectCard: React.FC<ProjectCardProps> = ({ data, t }) => {
  const {
    title,
    shortDescription,
    livePreview,
    githubLink,
    siteAge,
    type,
    cover,
    trust,
  } = data

  let typeLabel = type
  if (t) {
    if (type?.toLowerCase().includes('ai platform')) typeLabel = t.aiPlatform || type
    else if (type?.toLowerCase().includes('education')) typeLabel = t.education || type
    else if (type?.toLowerCase().includes('main')) typeLabel = t.mainProject
    else if (type?.toLowerCase().includes('client')) typeLabel = t.clientWork
    else if (type?.toLowerCase().includes('free')) typeLabel = t.free
    else if (type?.toLowerCase().includes('new')) typeLabel = t.new
    else if (type?.toLowerCase().includes('very popular')) typeLabel = t.veryPopular || type
    else if (type?.toLowerCase().includes('ai predictions')) typeLabel = t.aiPredictions || type
    else if (type?.toLowerCase().includes('ai automation')) typeLabel = t.aiAutomation || type
    else if (type?.toLowerCase().includes('live')) typeLabel = t.live || type
  }

  return (
    <div className="bg-secondary group flex flex-col rounded-2xl p-6 transition-all duration-300 hover:ring-1 hover:ring-accent/30">
      <div className="relative mb-4 overflow-hidden rounded-xl">
        <img
          src={cover}
          width={600}
          height={300}
          alt={`${title}`}
          className="h-[200px] w-full rounded-xl object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
        {typeLabel && (
          <span className="absolute top-3 left-3 rounded-md bg-black/60 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
            {typeLabel}
          </span>
        )}
      </div>

      <h3 className="text-neutral text-xl font-semibold tracking-tight">{title}</h3>

      <div className="mt-2 flex flex-wrap gap-3 text-xs text-primary-content">
        {siteAge && <span className="rounded-full bg-primary px-3 py-1">{siteAge}</span>}
        {trust && <span className="rounded-full bg-primary px-3 py-1 text-accent">{trust}</span>}
      </div>

      <p className="text-primary-content mt-3 flex-1 text-sm leading-relaxed">{shortDescription}</p>

      <div className="mt-5 flex gap-4 border-t border-border/50 pt-4">
        {livePreview && (
          <a
            href={livePreview}
            className="text-accent flex items-center gap-2 text-sm font-medium transition-colors duration-200 hover:opacity-80"
            target="_blank"
            onClick={() => {
              if (typeof window !== 'undefined' && window.gtag) {
                window.gtag('event', 'project_live_preview_click', {
                  event_category: 'engagement',
                  event_label: `Project: ${title}`,
                });
              }
            }}
          >
            <PreviewIcon className="h-auto w-4" />
            <span>{t?.livePreview || 'Live Preview'}</span>
          </a>
        )}
        {githubLink && (
          <a
            href={githubLink}
            className="text-primary-content flex items-center gap-2 text-sm font-medium transition-colors duration-200 hover:text-accent"
            target="_blank"
            onClick={() => {
              if (typeof window !== 'undefined' && window.gtag) {
                window.gtag('event', 'project_github_link_click', {
                  event_category: 'engagement',
                  event_label: `Project: ${title}`,
                });
              }
            }}
          >
            <GithubIcon className="w-4" />
            <span>{t?.githubLink || 'Github'}</span>
          </a>
        )}
      </div>
    </div>
  )
}

export default ProjectCard
