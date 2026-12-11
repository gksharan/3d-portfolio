import type { SVGProps } from 'react'

// Monochrome icons for Sharan's linked social profiles.

export function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M5.2 3.5a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4ZM3.4 9.4H7v11.1H3.4V9.4Zm5.8 0h3.4v1.5h.1a3.7 3.7 0 0 1 3.3-1.8c3.6 0 4.3 2.4 4.3 5.5v5.9h-3.6v-5.2c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7v5.3H9.2V9.4Z" />
    </svg>
  )
}

export function GitHubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M12 .9a11.1 11.1 0 0 0-3.5 21.6c.6.1.8-.3.8-.6v-2.1c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.6-1.3-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 .1.8 2.2 3.4 1.5.1-.7.4-1.2.7-1.5-2.5-.3-5.2-1.3-5.2-5.6 0-1.2.4-2.2 1.2-3-.1-.3-.5-1.5.1-3 0 0 1-.3 3.1 1.2a10.6 10.6 0 0 1 5.6 0C15.1 5.4 16 5.7 16 5.7c.6 1.5.2 2.7.1 3 1 .8 1.3 1.8 1.3 3 0 4.3-2.6 5.3-5.2 5.6.4.3.7 1 .7 1.9v3.1c0 .3.2.7.8.6A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  )
}

export function RedditIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M20.5 12.2c0-1.1-.9-2-2-2-.5 0-.9.2-1.3.5a9.3 9.3 0 0 0-4.4-1.3l.8-3.7 2.6.6a1.5 1.5 0 1 0 .2-1.1l-3.2-.8a.6.6 0 0 0-.7.5l-1 4.5a9.3 9.3 0 0 0-4.7 1.3 2 2 0 1 0-2.5 3.1 3.5 3.5 0 0 0-.1.9c0 3.1 3.5 5.6 7.8 5.6s7.8-2.5 7.8-5.6a3.5 3.5 0 0 0-.1-.9c.5-.4.8-1 .8-1.6ZM9 14a1.2 1.2 0 1 1 0-2.4A1.2 1.2 0 0 1 9 14Zm6.1 3.1a5.2 5.2 0 0 1-6.2 0 .5.5 0 0 1 .6-.8 4.1 4.1 0 0 0 5 0 .5.5 0 1 1 .6.8Zm-.1-3.1a1.2 1.2 0 1 1 0-2.4 1.2 1.2 0 0 1 0 2.4Z" />
    </svg>
  )
}

export function SnapchatIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M12 2.2c-2.8 0-4.4 2-4.4 5.1 0 .8.1 1.7.2 2.4-.4.2-1.2-.2-1.8-.5-.6-.3-1.2-.1-1.4.4-.2.5.2 1 1.1 1.3.4.1 1 .4 1.3.8-.2.8-.8 1.6-1.8 2.5-.7.6-1.3 1-2.1 1.3-.4.2-.5.6-.2.9.4.5 1.4.7 2.3.8.4 0 .5.3.6.7.1.4.4.6.9.5.9-.2 1.7-.3 2.5.2.8.5 1.5 1.2 2.8 1.2s2-.7 2.8-1.2c.8-.5 1.6-.4 2.5-.2.5.1.8-.1.9-.5.1-.4.2-.6.6-.7.9-.1 1.9-.3 2.3-.8.3-.3.2-.7-.2-.9-.8-.3-1.4-.7-2.1-1.3-1-.9-1.6-1.7-1.8-2.5.3-.4.9-.7 1.3-.8.9-.3 1.3-.8 1.1-1.3-.2-.5-.8-.7-1.4-.4-.6.3-1.4.7-1.8.5.1-.7.2-1.6.2-2.4 0-3.1-1.6-5.1-4.4-5.1Z" />
    </svg>
  )
}

export function XIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.7 5.6 22H2.4l7.3-8.4L1.8 2h6.5l4.5 6.7L18.9 2Zm-1.1 18h1.7L7.3 3.9H5.5L17.8 20Z" />
    </svg>
  )
}

export const SOCIAL_ICONS = {
  linkedin: LinkedInIcon,
  github: GitHubIcon,
  reddit: RedditIcon,
  snapchat: SnapchatIcon,
  x: XIcon,
}
