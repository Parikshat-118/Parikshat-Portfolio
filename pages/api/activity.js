import { loadActivity } from '../../server/activity.mjs'
import catalog from '../../data/catalog.json'

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET')
    return res.status(405).json({ error: 'Use GET.' })
  }
  res.json(await loadActivity(catalog, process.env))
}
