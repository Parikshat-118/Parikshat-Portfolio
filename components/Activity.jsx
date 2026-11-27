import catalog from '../data/catalog.json'
export default function Activity(){
  const {stats,checkedAt,repositories}=catalog
  return <section className="activity content-section"><p className="section-kicker"><i/> CODING ACTIVITY</p><h2>By the numbers<span>.</span></h2><div className="metrics">
   <a href={stats.leetcodeUrl || '/about/'}><strong>{stats.leetcode}</strong><span>LeetCode problems solved ↗</span><small>{stats.leetcodeUrl?'LeetCode profile':'Self-reported in previous portfolio'}</small></a>
   <a href={stats.prUrl}><strong>{stats.pullRequests}</strong><span>Public pull requests authored ↗</span><small>GitHub</small></a>
   <a href="/projects/"><strong>{repositories.length}</strong><span>Public repositories →</span><small>Project directory</small></a>
   </div><p className="micro updated">Snapshot · {checkedAt.slice(0,10)}</p></section>
}
