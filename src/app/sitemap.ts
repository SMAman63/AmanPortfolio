import type { MetadataRoute } from "next"

import { SITE_INFO } from "@/config/site"
import { getAllPosts, getPostsByCategory } from "@/features/blog/data/posts"
import { PROJECTS } from "@/features/portfolio/data/projects"

export default function sitemap(): MetadataRoute.Sitemap {
  const allPosts = getAllPosts()
  const posts = allPosts.map((post) => ({
    url: `${SITE_INFO.url}/blog/${post.slug}`,
    lastModified: new Date(post.metadata.updatedAt).toISOString(),
  }))

  const projectRoutes = PROJECTS.map((project) => ({
    url: `${SITE_INFO.url}/projects/${project.id}`,
    lastModified: new Date().toISOString(),
  }))

  const componentPosts = getPostsByCategory("components")
  const components = componentPosts.map((post) => ({
    url: `${SITE_INFO.url}/components/${post.slug}`,
    lastModified: new Date(post.metadata.updatedAt).toISOString(),
  }))

  const routePaths = [
    "",
    "/projects",
    ...(allPosts.length > 0 ? ["/blog"] : []),
    ...(componentPosts.length > 0 ? ["/components"] : []),
  ]

  const routes = routePaths.map((route) => ({
    url: `${SITE_INFO.url}${route}`,
    lastModified: new Date().toISOString(),
  }))

  return [...routes, ...projectRoutes, ...posts, ...components]
}
