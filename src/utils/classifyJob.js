// Every feed describes jobs differently. These rules put them into shared groups.

// Order matters: the first pattern that matches wins
const categoryRules = [
  ['Design', /design|\bux\b|\bui\b|creative|illustrat/i],
  ['Data & AI', /data|analytics|machine learning|\bai\b|scientist/i],
  ['DevOps & Security', /devops|\bsre\b|infrastructure|cyber|security|sysadmin|cloud/i],
  ['Engineering', /engineer|developer|programm|software|back.?end|front.?end|full.?stack|\bqa\b|testing|architect/i],
  ['Customer Support', /customer|support|success/i],
  ['Marketing', /marketing|\bseo\b|content|social media|growth|brand/i],
  ['Sales', /sales|account (executive|manager)|business development/i],
  ['Product & Operations', /product|project|program|operations|scrum/i],
  ['Finance & Legal', /financ|accounting|accountant|legal|compliance|payroll|counsel/i],
  ['People & HR', /\bhr\b|recruit|talent|people/i],
  ['Writing', /writ|editor|translat/i],
]

export const CATEGORIES = [...categoryRules.map(([name]) => name), 'Other']
export const TYPES = ['Full-time', 'Part-time', 'Contract', 'Internship', 'Not stated']
export const LEVELS = ['Entry', 'Mid / not stated', 'Senior', 'Lead & above']
export const REGIONS = ['Worldwide', 'North America', 'Europe', 'Asia Pacific', 'Latin America', 'Other']

const match = (text) => categoryRules.find(([, pattern]) => pattern.test(text))?.[0]

// Trust the feed's own category first, then fall back to the job title
export function categorize(feedCategory, title) {
  return match(feedCategory) ?? match(title) ?? 'Other'
}

export function getType(raw = '') {
  if (/intern(ship)?\b/i.test(raw)) return 'Internship'
  if (/contract|freelance/i.test(raw)) return 'Contract'
  if (/part.?time/i.test(raw)) return 'Part-time'
  if (/full.?time/i.test(raw)) return 'Full-time'
  return 'Not stated'
}

export function getLevel(raw = '', title = '') {
  const text = `${raw} ${title}`
  if (/director|head of|\bvp\b|chief|\blead\b|principal|\bstaff\b/i.test(text)) return 'Lead & above'
  if (/senior|\bsr\b/i.test(text)) return 'Senior'
  if (/junior|entry|graduate|\bintern(ship)?\b/i.test(text)) return 'Entry'
  return 'Mid / not stated'
}

const regionRules = [
  ['Worldwide', /worldwide|anywhere|global/i],
  ['North America', /\busa?\b|united states|canada|north america/i],
  ['Europe', /europe|emea|\buk\b|united kingdom|germany|france|spain|ireland|poland|netherlands|sweden|italy|portugal|austria|czech|slovakia|romania/i],
  ['Asia Pacific', /asia|apac|india|japan|singapore|philippines|australia|new zealand|hong kong/i],
  ['Latin America', /latam|latin america|brazil|mexico|argentina|colombia/i],
]

// A job can be open to several regions at once
export function getRegions(location = '') {
  const found = regionRules.filter(([, pattern]) => pattern.test(location)).map(([name]) => name)
  return found.length > 0 ? found : ['Other']
}
