// Every feed describes jobs differently. These rules put them into shared groups.

const IT_PATTERN =
  /information technology|technical support|help ?desk|service desk|desktop support|systems? admin|sysadmin|network (engineer|admin|technician|specialist)|database admin|\bdba\b|\bit (support|specialist|admin|administrator|manager|technician|analyst|engineer|operations|director|consultant|lead)\b/i

// Order matters: the first pattern that matches wins
const categoryRules = [
  ['Design', /design|\bux\b|\bui\b|creative|illustrat/i],
  ['Data & AI', /data|analytics|machine learning|\bai\b|scientist/i],
  ['Information Technology', IT_PATTERN],
  ['DevOps & Security', /devops|\bsre\b|infrastructure|cyber|security|cloud/i],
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
  // An IT title wins: feeds often file these under "Support" or "Engineering"
  if (IT_PATTERN.test(title)) return 'Information Technology'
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

// A short job role read from the title, shown on cards and used as a filter
const roleRules = [
  ['Full Stack Developer', /full.?stack/i],
  ['Frontend Developer', /front.?end|\breact\b|angular|\bvue\b/i],
  ['Backend Developer', /back.?end|\bnode\b|django|\brails\b|\bjava\b|golang|\.net\b/i],
  ['Mobile Developer', /mobile (developer|engineer)|\bios\b|android|flutter/i],
  ['Web Developer', /wordpress|web develop|\bphp\b|shopify/i],
  ['QA Engineer', /\bqa\b|quality assurance|\btest(er|ing)?\b/i],
  ['IT Support', /technical support|help ?desk|service desk|desktop support|\bit (support|technician|specialist)\b|support (engineer|technician)/i],
  ['System / Network Admin', /systems? admin|sysadmin|network|database admin|\bdba\b/i],
  ['DevOps / Cloud Engineer', /devops|\bsre\b|reliability|cloud|infrastructure|platform engineer/i],
  ['Security Specialist', /security|cyber/i],
  ['Data Engineer', /data (platform )?engineer/i],
  ['Data Scientist / AI', /data scien|machine learning|\bai\b|\bml\b/i],
  ['Data Analyst', /data|analytics|business intelligence/i],
  ['UI/UX Designer', /\bux\b|\bui\b|product design/i],
  ['Designer', /design/i],
  ['Solutions Engineer', /solutions? (engineer|architect|consultant)|sales engineer|pre.?sales/i],
  ['Product Manager', /product (manager|owner|lead)|head of product/i],
  ['Project Manager', /(project|program) manager|scrum/i],
  ['Customer Success', /customer success/i],
  ['Account Executive', /account executive/i],
  ['Account Manager', /account (manager|director)/i],
  ['Sales Representative', /sales|business development|\b[bs]dr\b/i],
  ['Marketing Specialist', /marketing|\bseo\b|social|content|growth|brand|paid/i],
  ['Customer Support', /customer|support/i],
  ['Recruiter / HR', /recruit|talent|\bhr\b|people/i],
  ['Finance / Accounting', /financ|account|payroll/i],
  ['Legal / Compliance', /legal|counsel|compliance/i],
  ['Writer / Editor', /writer|editor|translat/i],
  ['Consultant', /consultant/i],
  ['Software Developer', /engineer|developer|architect|programm/i],
  ['Manager', /manager|director|head of|\blead\b/i],
]

export function getRole(title) {
  return roleRules.find(([, pattern]) => pattern.test(title))?.[0] ?? 'Other role'
}
