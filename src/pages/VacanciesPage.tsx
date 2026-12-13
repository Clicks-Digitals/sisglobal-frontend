import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'

import Arrow from '@/components/Arrow'
import { useVacancies } from '@/content/collections'

export default function VacanciesPage() {
  const { page, heroImage, list: vacancies, locations: vacancyLocations } = useVacancies()
  const [searchParams, setSearchParams] = useSearchParams()
  const [query, setQuery] = useState(searchParams.get('q') ?? '')
  const [location, setLocation] = useState(searchParams.get('location') ?? '')

  const appliedQuery = searchParams.get('q') ?? ''
  const appliedLocation = searchParams.get('location') ?? ''

  const results = useMemo(() => {
    const needle = appliedQuery.trim().toLowerCase()
    return vacancies.filter((vacancy) => {
      const matchesQuery = !needle
        || vacancy.title.toLowerCase().includes(needle)
        || vacancy.unit.toLowerCase().includes(needle)
        || vacancy.summary.toLowerCase().includes(needle)
        || vacancy.overview.toLowerCase().includes(needle)
        // A search for a place finds the vacancies there, whichever way the place was written.
        || vacancy.city.toLowerCase().includes(needle)
        || vacancy.location.toLowerCase().includes(needle)
      const matchesLocation = !appliedLocation || vacancy.location === appliedLocation
      return matchesQuery && matchesLocation
    })
  }, [vacancies, appliedQuery, appliedLocation])

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const next = new URLSearchParams()
    if (query.trim()) next.set('q', query.trim())
    if (location) next.set('location', location)
    setSearchParams(next)
  }

  const clearFilters = () => {
    setQuery('')
    setLocation('')
    setSearchParams({})
  }

  return (
    <main className="vacancies-page">
      <section className="about-hero vacancies-hero" aria-labelledby="vacancies-title">
        <div className="about-hero-visual" style={{ backgroundImage: `url(${heroImage})` }} aria-hidden="true" />
        <div className="container about-hero-inner">
          <div className="about-hero-copy">
            <p className="eyebrow light">{page.eyebrow}</p>
            <h1 id="vacancies-title">{page.title}</h1>
            {page.lead ? <p>{page.lead}</p> : null}
          </div>
        </div>
      </section>

      <form className="vacancy-search" onSubmit={submitSearch} role="search">
        <div className="container vacancy-search-inner">
          <label className="vacancy-field">
            <span>Job Title or Keyword</span>
            <input
              name="q"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Field engineer, payroll, ICT…"
            />
          </label>
          <label className="vacancy-field">
            <span>Location</span>
            <select name="location" value={location} onChange={(event) => setLocation(event.target.value)}>
              <option value="">All locations</option>
              {vacancyLocations.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </label>
          <button className="button button-primary" type="submit">Search</button>
        </div>
      </form>

      <section className="section vacancy-results">
        <div className="container">
          <div className="vacancy-results-head">
            <p>{results.length} {results.length === 1 ? 'vacancy' : 'vacancies'}</p>
            {(appliedQuery || appliedLocation) ? (
              <button type="button" className="text-link" onClick={clearFilters}>Clear Filters</button>
            ) : null}
          </div>
          {results.length ? (
            <ul className="vacancy-list">
              {results.map((vacancy) => (
                <li key={vacancy.uid}>
                  <article className="vacancy-card">
                    <div>
                      <p className="vacancy-meta">{vacancy.unit} · {vacancy.type}</p>
                      <h2>{vacancy.title}</h2>
                      <p>{vacancy.summary}</p>
                      <p className="vacancy-place">{vacancy.location}</p>
                    </div>
                    <Link className="button button-secondary" to={`/vacancies/${vacancy.id}`}>Learn More <Arrow /></Link>
                  </article>
                </li>
              ))}
            </ul>
          ) : (
            <p className="vacancy-empty">No vacancies match that search. Try another title, keyword or location.</p>
          )}
        </div>
      </section>
    </main>
  )
}
