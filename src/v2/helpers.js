const FEATURED_NAMES = [
  'Custom Device Activation for Community Users',
  'Apex Helper - Formatter (VS Code Extension)',
  'MockAPI – Dynamic API Response Server',
]

const SKILL_GROUPS = [
  {
    title: 'Salesforce',
    match: /salesforce|apex|lwc|oauth|flow|cpq|formula|managed|process builder|objects|validation|email alerts|reports/i,
  },
  {
    title: 'Backend',
    match: /\bjava\b|spring|thymeleaf|jpa|node|express|postgres|docker|ngrok|render/i,
  },
  {
    title: 'Frontend and tools',
    match: /javascript|html|css|react|git|visual studio/i,
  },
  {
    title: 'Support platforms',
    match: /zoho/i,
  },
]

export function cleanDate(value) {
  return (value || '').replace(',', '')
}

export function formatRange(start, end) {
  if (!start && end) return `Through ${cleanDate(end)}`
  const from = cleanDate(start) || 'Started'
  const to = end ? cleanDate(end) : 'Present'
  return `${from} – ${to}`
}

export function projectKind(project) {
  const name = project?.name || ''
  if (/zoho/i.test(name)) return 'support'
  if (/mockapi|apex helper|portfolio/i.test(name)) return 'tools'
  return 'salesforce'
}

export function featuredProjects(projects) {
  const list = projects || []
  const picked = FEATURED_NAMES
    .map((name) => list.find((project) => project.name === name))
    .filter(Boolean)
  return picked.length ? picked : list.slice(0, 3)
}

export function groupSkills(skills) {
  const remaining = [...(skills || [])]
  const groups = SKILL_GROUPS.map((group) => {
    const items = []
    for (let i = remaining.length - 1; i >= 0; i -= 1) {
      if (group.match.test(remaining[i])) {
        items.unshift(remaining[i])
        remaining.splice(i, 1)
      }
    }
    return { title: group.title, items }
  }).filter((group) => group.items.length)

  if (remaining.length) {
    groups.push({ title: 'Other', items: remaining })
  }
  return groups
}

export function shortCopy(text, max = 180) {
  const value = (text || '').replace(/\s+/g, ' ').trim()
  if (value.length <= max) return value
  return `${value.slice(0, max).replace(/\s+\S*$/, '')}…`
}
