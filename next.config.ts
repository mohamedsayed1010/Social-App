import type { NextConfig } from 'next'
 
const config: NextConfig = {
  images: {
    remotePatterns: [
      {

        // https://linked-posts.routemisr.com/uploads/0052efc8-a10b-4988-9235-7b6985f6d4d8-hhh.jpg
        protocol: 'https',
        hostname: 'linked-posts.routemisr.com',
        pathname: '/uploads/**',
        search: '',
      },
    ],
  },
}
 
export default config