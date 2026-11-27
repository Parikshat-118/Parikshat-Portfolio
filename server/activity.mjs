const activityCache = new Map()
const successTTL = 5 * 60 * 1000
const retryTTL = 60 * 1000

async function activityJSON(url, init = {}) {
  const response = await fetch(url, { ...init, signal: AbortSignal.timeout(5500) })
  if (!response.ok) throw new Error('Activity provider returned ' + response.status)
  return response.json()
}

async function activityMetric(key, fallback, read) {
  const previous = activityCache.get(key)
  if (previous && Date.now() < previous.expires) return previous.metric

  let metric, ttl
  try {
    const value = await read()
    if (!Number.isSafeInteger(value) || value < 0) throw new Error('Invalid activity count')
    metric = { value, checkedAt: new Date().toISOString(), live: true }
    ttl = successTTL
  } catch {
    metric = { ...(previous?.metric || fallback), live: false }
    ttl = retryTTL
  }
  activityCache.set(key, { metric, expires: Date.now() + ttl })
  return metric
}

export async function loadActivity(catalog, env = {}) {
  const { stats, checkedAt, repositories } = catalog
  const username = stats.leetcodeUsername
  const githubName = 'Parikshat-118'
  const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'Lunarfolio' }
  if (env.GITHUB_TOKEN) headers.Authorization = 'Bearer ' + env.GITHUB_TOKEN

  const [leetcode, pullRequests, publicRepos] = await Promise.all([
    activityMetric('leetcode', { value: stats.leetcode, checkedAt: stats.leetcodeCheckedAt || checkedAt }, async () => {
      const result = await activityJSON('https://leetcode.com/graphql', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'User-Agent': 'Lunarfolio' },
        body: JSON.stringify({
          query: 'query PortfolioSolved($username: String!) { matchedUser(username: $username) { submitStatsGlobal { acSubmissionNum { difficulty count } } } }',
          variables: { username },
        }),
      })
      return result.data?.matchedUser?.submitStatsGlobal?.acSubmissionNum?.find(entry => entry.difficulty === 'All')?.count
    }),
    activityMetric('pullRequests', { value: stats.pullRequests, checkedAt }, async () => {
      const query = new URLSearchParams({ q: 'is:pr is:public author:' + githubName, per_page: '1' })
      const result = await activityJSON('https://api.github.com/search/issues?' + query, { headers })
      return result.incomplete_results ? undefined : result.total_count
    }),
    activityMetric('publicRepos', { value: repositories.length, checkedAt }, async () => {
      try {
        const result = await activityJSON('https://api.github.com/users/' + githubName, { headers })
        if (Number.isSafeInteger(result.public_repos)) return result.public_repos
      } catch {
        // GitHub applies separate limits to profile and search requests.
      }
      const query = new URLSearchParams({ q: 'user:' + githubName + ' is:public fork:true', per_page: '1' })
      const result = await activityJSON('https://api.github.com/search/repositories?' + query, { headers })
      return result.incomplete_results ? undefined : result.total_count
    }),
  ])

  return { leetcode, pullRequests, publicRepos }
}
