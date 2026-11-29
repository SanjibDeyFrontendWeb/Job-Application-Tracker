import { useState } from 'react'
import { CURRENCIES, STATUSES, validateApplication } from '../utils/applications.js'
import Button from './Button.jsx'
import Card from './Card.jsx'
import FormInput from './FormInput.jsx'

function Section({ title, hint, children }) {
  return (
    <fieldset className="p-5">
      <legend className="sr-only">{title}</legend>
      <div aria-hidden="true" className="mb-4">
        <p className="font-semibold">{title}</p>
        <p className="text-sm text-stone-500 dark:text-stone-400">{hint}</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">{children}</div>
    </fieldset>
  )
}

// The form owns what is being typed; the parent decides what saving means
export default function ApplicationForm({ initialValues, submitLabel, onSubmit, onCancel }) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})

  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const found = validateApplication(values)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    onSubmit({
      ...values,
      company: values.company.trim(),
      role: values.role.trim(),
      jobUrl: values.jobUrl.trim(),
    })
  }

  // The props every field shares
  const field = (name) => ({ name, value: values[name], error: errors[name], onChange: handleChange })

  return (
    <Card>
      <form onSubmit={handleSubmit} noValidate className="divide-y divide-stone-200 dark:divide-stone-800">
        <Section title="The job" hint="Fields marked * are required.">
          <FormInput label="Company *" {...field('company')} />
          <FormInput label="Role *" {...field('role')} />
          <FormInput label="Job link" type="url" placeholder="https://" className="sm:col-span-2" {...field('jobUrl')} />
        </Section>

        <Section title="Progress" hint="Choose Saved if you have not applied yet.">
          <FormInput label="Status" as="select" {...field('status')}>
            {STATUSES.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </FormInput>
          <FormInput
            label={values.status === 'Saved' ? 'Applied date' : 'Applied date *'}
            type="date"
            {...field('appliedDate')}
          />
          <FormInput label="Interview date" type="date" {...field('interviewDate')} />
        </Section>

        <Section title="Salary and notes" hint="Optional.">
          <div className="grid gap-4 sm:col-span-2 sm:grid-cols-3">
            <FormInput label="Minimum salary" type="number" min="0" {...field('salaryMin')} />
            <FormInput label="Maximum salary" type="number" min="0" {...field('salaryMax')} />
            <FormInput label="Currency" as="select" {...field('currency')}>
              {CURRENCIES.map((currency) => (
                <option key={currency}>{currency}</option>
              ))}
            </FormInput>
          </div>
          <FormInput label="Notes" as="textarea" rows={4} className="sm:col-span-2" {...field('notes')} />
        </Section>

        <div className="flex justify-end gap-3 p-5">
          <Button variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit">{submitLabel}</Button>
        </div>
      </form>
    </Card>
  )
}
