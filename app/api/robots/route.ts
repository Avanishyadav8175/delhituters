import { NextResponse } from 'next/server'

export const dynamic = 'force-static'

export async function GET() {
  const robots = `User-agent: *
Allow: /

# Sitemap
Sitemap: https://delhitutors.com/sitemap.xml

# Disallow admin and private areas
Disallow: /admin/
Disallow: /private/
Disallow: /_next/
Disallow: /api/

# Allow important pages
Allow: /
Allow: /about
Allow: /blog
Allow: /contact
Allow: /blog/*`

  return new NextResponse(robots, {
    headers: {
      'Content-Type': 'text/plain',
    },
  })
}