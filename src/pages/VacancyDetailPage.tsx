import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useParams } from 'react-router-dom'

import Arrow from '@/components/Arrow'
import Missing from '@/components/ContentWait'
import Check from '@/components/Check'
import { useVacancies } from '@/content/collections'
import { sendForm } from '@/content/forms'
import { jobPosting } from '@/content/jobPosting'
import { useSettings } from '@/content/store'

export default function VacancyDetailPage() {
  const { id = '' } = useParams()
  const vacancy = useVacancies().get(id)
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const { siteName } = useSettings().general

  // The listing as job search services read it: this is where the vacancy's city and posting date go.
  const listing = useMemo(() => (vacancy ? JSON.stringify(jobPosting(vacancy, siteName)) : ''), [vacancy, siteName])
  useEffect(() => {
    if (!listing) return
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.id = 'vacancy-listing'
    script.text = listing
    document.head.appendChild(script)
    return () => script.remove()
  }, [listing])

  if (!vacancy) return <Missing to="/vacancies" />

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const application = new FormData(event.currentTarget)
    application.append('vacancy', vacancy.id)
    application.append('page', `/vacancies/${vacancy.id}`)
    setSending(true)
    setError('')
    sendForm('application', application)
      .then(
        () => setSent(true),
        (problem: Error) => setError(problem.message),
      )
      .finally(() => setSending(false))
  }

  return (
    <main className="vacancy-detail-page">
      <section className="vacancy-detail-hero">
        <div className="container">
          <Link className="text-link" to="/vacancies"><Arrow dir="left" /> All Vacancies</Link>
          <p className="vacancy-meta">{vacancy.unit} · {vacancy.type} · {vacancy.location}</p>
          <h1>{vacancy.title}</h1>
          <p>{vacancy.summary}</p>
          <a className="button button-primary" href="#apply">Apply Now</a>
        </div>
      </section>

      <section className="section vacancy-detail">
        <div className="container vacancy-detail-grid">
          <div className="vacancy-copy">
            <h2>The role</h2>
            <p>{vacancy.overview}</p>
            <h2>What you will do</h2>
            <ul>
              {vacancy.responsibilities.map((item, index) => <li key={index}>{item}</li>)}
            </ul>
            <h2>What we look for</h2>
            <ul>
              {vacancy.requirements.map((item, index) => <li key={index}>{item}</li>)}
            </ul>
          </div>

          <aside id="apply" className="form-card vacancy-apply">
            {sent ? (
              <div className="success-state">
                <span><Check /></span>
                <h3>Application received</h3>
                <p>Thank you. The SIS Global hiring team will review your application for {vacancy.title}.</p>
                <button className="button button-secondary" type="button" onClick={() => setSent(false)}>Submit Another</button>
              </div>
            ) : (
              <form onSubmit={submit}>
                <div className="form-heading">
                  <h3>Apply Now</h3>
                  <p>Fields marked with * are required.</p>
                </div>
                <div className="form-grid vacancy-form-grid">
                  <label>Full name *<input required name="name" placeholder="Your full name" /></label>
                  <label>Email *<input required type="email" name="email" placeholder="name@email.com" /></label>
                  <label>Phone<input name="phone" placeholder="+966…" /></label>
                  <label>Current location<input name="location" placeholder="City, country" defaultValue={vacancy.location} /></label>
                  <label className="wide">CV / resume *<input required type="file" name="cv" accept=".pdf,.doc,.docx" /></label>
                  <label className="wide">Message<textarea name="message" rows={4} placeholder="A short note about your experience" /></label>
                </div>
                {error ? <p className="form-verify-error" role="alert">{error}</p> : null}
                <button className="button button-primary form-submit" type="submit" disabled={sending}>Submit Application</button>
              </form>
            )}
          </aside>
        </div>
      </section>
    </main>
  )
}
