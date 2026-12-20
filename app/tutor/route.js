import { tutor } from '../../lib/tutor.mjs'

export const runtime = 'nodejs'

export async function POST(request) {
  return tutor(request, process.env.NVIDIA_API_KEY)
}
