# IHK Varazdin Website

Official website for IHK Varazdin ice hockey team. Built with Astro, featuring news, events, and team information.

## Architecture

This is a static website built with [Astro](https://astro.build/), a modern web framework optimized for content-driven websites. The application is deployed to [Cloudflare Pages](https://pages.cloudflare.com/), leveraging Cloudflare's global CDN for fast, reliable content delivery worldwide.

### Key Technologies
- **Astro** - Static site generator with partial hydration
- **Cloudflare Pages** - Deployment platform with edge network delivery
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling (if applicable)

### Deployment
Astro 7.4.7 requires Node.js 22.23.4 or newer. Configure the Cloudflare Pages build environment to use a supported Node version before deploying.

The site is automatically deployed to Cloudflare Pages on every push to the main branch, providing:
- Global edge network distribution
- Automatic HTTPS
- Instant cache invalidation
- Preview deployments for pull requests
