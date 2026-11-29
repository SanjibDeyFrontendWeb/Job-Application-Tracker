export const STATUSES = ['Saved', 'Applied', 'Interview', 'Offer', 'Rejected']

export const CURRENCIES = ['INR', 'USD', 'EUR', 'GBP']

// Today as YYYY-MM-DD in the user's own time zone
export function today() {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}

export function formatDate(value) {
  if (!value) return 'Not set'
  const [year, month, day] = value.split('-').map(Number)
  return new Date(year, month - 1, day).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export function formatSalary({ salaryMin, salaryMax, currency }) {
  const format = (amount) =>
    new Intl.NumberFormat(currency === 'INR' ? 'en-IN' : 'en-US', {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(amount)

  if (salaryMin && salaryMax) return `${format(salaryMin)} – ${format(salaryMax)}`
  if (salaryMin) return `From ${format(salaryMin)}`
  if (salaryMax) return `Up to ${format(salaryMax)}`
  return 'Salary not set'
}

export const emptyApplication = {
  company: '',
  role: '',
  status: 'Applied',
  appliedDate: '',
  interviewDate: '',
  salaryMin: '',
  salaryMax: '',
  currency: 'INR',
  jobUrl: '',
  notes: '',
}

// Returns an object like { company: 'message' }. Empty object means valid.
export function validateApplication(values) {
  const errors = {}
  if (!values.company.trim()) errors.company = 'Company is required.'
  if (!values.role.trim()) errors.role = 'Role is required.'
  if (values.status !== 'Saved' && !values.appliedDate) {
    errors.appliedDate = 'Applied date is required.'
  }
  if (Number(values.salaryMin) < 0) errors.salaryMin = 'Salary cannot be negative.'
  if (Number(values.salaryMax) < 0) errors.salaryMax = 'Salary cannot be negative.'
  if (values.salaryMin && values.salaryMax && Number(values.salaryMin) > Number(values.salaryMax)) {
    errors.salaryMax = 'Maximum is lower than minimum.'
  }
  // Only web links, so a "javascript:" address can never become a clickable link
  if (values.jobUrl.trim() && !/^https?:\/\//i.test(values.jobUrl.trim())) {
    errors.jobUrl = 'Start the link with http:// or https://'
  }
  return errors
}
