import { MetadataRoute } from 'next'
import { SITE_METADATA } from '@/data/metadata'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_METADATA.title,
    short_name: 'Kartik Sharma',
    description: SITE_METADATA.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#030712',
    theme_color: '#00c3ff',
    icons: [
      {
        src: '/icon.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}
