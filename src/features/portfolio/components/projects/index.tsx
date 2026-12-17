import { ArrowRightIcon } from "lucide-react"
import Link from "next/link"

import { CollapsibleList } from "@/components/collapsible-list"
import { Button } from "@/components/ui/button"

import { PROJECTS } from "../../data/projects"
import { Panel, PanelHeader, PanelTitle, PanelTitleSup } from "../panel"
import { ProjectItem } from "./project-item"

export function Projects() {
  return (
    <Panel id="projects">
      <PanelHeader>
        <PanelTitle>
          Projects
          <PanelTitleSup>({PROJECTS.length})</PanelTitleSup>
        </PanelTitle>
      </PanelHeader>

      <CollapsibleList
        items={PROJECTS}
        max={4}
        renderItem={(item) => <ProjectItem project={item} />}
      />

      <div className="screen-line-before flex justify-center py-2">
        <Button className="px-3" variant="default" asChild>
          <Link href="/projects">
            All Projects Showcase
            <ArrowRightIcon />
          </Link>
        </Button>
      </div>
    </Panel>
  )
}
