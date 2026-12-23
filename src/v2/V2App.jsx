import { useEffect, useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import dp from '../assets/dp.jpg'
import emptyBadge from '../assets/empty-badge.svg'
import {
  getCertifications,
  getEmployment,
  getProfile,
  getProjects,
  getSchools,
  getSkills,
  sendMessage,
} from '../lib/SalesforceService'
import {
  featuredProjects,
  formatRange,
  groupSkills,
  projectKind,
  shortCopy,
} from './helpers'
import { PORTFOLIO_VERSION } from '../config'
import './v2.css'

const FILTERS = [
  { id: 'salesforce', label: 'Salesforce' },
  { id: 'tools', label: 'Tools' },
  { id: 'support', label: 'Support' },
  { id: 'fun', label: 'Fun' },
]

const LEAD = 'I build identity, login, and Experience Cloud systems for Salesforce communities — device activation, passwordless auth, and social login.'

function V2App() {
  const [filter, setFilter] = useState('salesforce')
  const profileQuery = useQuery({ queryKey: ['profile'], queryFn: getProfile, staleTime: 60000 })
  const projectsQuery = useQuery({ queryKey: ['projects'], queryFn: getProjects, staleTime: 60000 })
  const skillsQuery = useQuery({ queryKey: ['Skills'], queryFn: getSkills, staleTime: 60000 })
  const schoolsQuery = useQuery({ queryKey: ['Education'], queryFn: getSchools, staleTime: 60000 })
  const employmentQuery = useQuery({ queryKey: ['Employment'], queryFn: getEmployment, staleTime: 60000 })
  const certsQuery = useQuery({ queryKey: ['Certifications'], queryFn: getCertifications, staleTime: 60000 })

  useEffect(() => {
    const previous = document.title
    document.title = 'Vishal Das | Portfolio v2'
    return () => {
      document.title = previous
    }
  }, [])

  const profile = profileQuery.data
  const employment = employmentQuery.data?.[0]
  const projects = projectsQuery.data
  const featured = useMemo(() => featuredProjects(projects), [projects])
  const visibleProjects = useMemo(() => {
    const list = projects || []
    return list.filter((project) => projectKind(project) === filter)
  }, [filter, projects])
  const skillGroups = useMemo(() => groupSkills(skillsQuery.data), [skillsQuery.data])

  const loading = [profileQuery, projectsQuery, skillsQuery, schoolsQuery, employmentQuery, certsQuery]
    .some((query) => query.isLoading)
  const error = [profileQuery, projectsQuery, skillsQuery, schoolsQuery, employmentQuery, certsQuery]
    .find((query) => query.error)?.error

  return (
    <div className="v2">
      <header className="v2-top">
        <div className="v2-shell v2-top-inner">
          <a className="v2-brand" href="#overview">
            <span className="v2-mark">VD</span>
            <span>Vishal Das</span>
          </a>
          <nav className="v2-nav" aria-label="Portfolio sections">
            <a href="#overview">Overview</a>
            <a href="#work">Work</a>
            <a href="#background">Background</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main className="v2-shell v2-main">
        {error ? (
          <p className="v2-status">The portfolio data could not load. Refresh the page and try again.</p>
        ) : null}

        <section className="v2-section" id="overview">
          <div className="v2-hero">
            <img className="v2-photo" src={dp} alt="Portrait of Vishal Das" />
            <div>
              <p className="v2-kicker">{employment?.info || 'Senior Salesforce Developer'}</p>
              <h1>{profile?.Name || 'Vishal Das'}</h1>
              <p className="v2-lead">{LEAD}</p>
              <p className="v2-meta">
                {[
                  profile?.MailingAddress ? `${profile.MailingAddress.city}, India` : 'Mohali, India',
                  employment?.name,
                  employment?.start_date ? `Since ${employment.start_date.replace(',', '')}` : 'Since Jan 2022',
                ].filter(Boolean).join(' · ')}
              </p>
              <div className="v2-actions">
                <a className="v2-btn v2-btn-primary" href="#work">View work</a>
                <a className="v2-btn" href="#contact">Email Vishal</a>
              </div>
            </div>
          </div>

          <div className="v2-section-head">
            <h2>Selected work</h2>
            <a className="v2-text-btn" href="#work">See all projects</a>
          </div>
          <div className="v2-featured">
            {(loading && !featured.length ? Array.from({ length: 3 }) : featured).map((project, index) => (
              <article className="v2-card" key={project?.uuid || index}>
                {project ? (
                  <>
                    <p className="v2-date">{formatRange(project.start_date, project.end_date)}</p>
                    <h3>{project.name}</h3>
                    <p>{shortCopy(project.descrption)}</p>
                  </>
                ) : (
                  <div className="v2-skel" style={{ minHeight: 120 }} />
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="v2-section" id="work">
          <div className="v2-section-head">
            <h2>Work</h2>
            <p className="v2-meta">Client delivery and personal tools, newest first.</p>
          </div>
          <div className="v2-filters" role="tablist" aria-label="Work type">
            {FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`v2-chip${filter === item.id ? ' is-active' : ''}`}
                aria-pressed={filter === item.id}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <ol className="v2-work-list">
            {visibleProjects.map((project) => (
              <li className="v2-work-item" key={project.uuid}>
                <p className="v2-date">{formatRange(project.start_date, project.end_date)}</p>
                <h3>{project.name}</h3>
                <p>{project.descrption}</p>
                {project.more_info ? (
                  <p>
                    <a href={project.more_info} target="_blank" rel="noopener noreferrer">Open project</a>
                  </p>
                ) : null}
              </li>
            ))}
            {!loading && !visibleProjects.length ? (
              <li className="v2-work-item">
                <p>No projects in this tab yet.</p>
              </li>
            ) : null}
          </ol>
        </section>

        <section className="v2-section" id="background">
          <div className="v2-split">
            <div className="v2-panel">
              <h2>Experience</h2>
              {(employmentQuery.data || []).map((job) => (
                <article className="v2-timeline" key={job.uuid}>
                  <p className="v2-date">{formatRange(job.start_date, job.end_date)}</p>
                  <h3>{job.info}</h3>
                  <p>{job.name}</p>
                  <p>{job.addition_info}</p>
                </article>
              ))}
            </div>
            <div className="v2-panel">
              <h2>Education</h2>
              {(schoolsQuery.data || []).map((school) => (
                <article className="v2-timeline" key={school.uuid}>
                  <p className="v2-date">{formatRange(school.start_date, school.end_date)}</p>
                  <h3>{school.info || school.name}</h3>
                  {school.info ? <p>{school.name}</p> : null}
                  <p>{school.addition_info}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="v2-panel" style={{ marginTop: 12 }}>
            <h2>Skills</h2>
            <div className="v2-skill-groups">
              {skillGroups.map((group) => (
                <div className="v2-skill-group" key={group.title}>
                  <h3>{group.title}</h3>
                  <p>{group.items.join(', ')}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="v2-panel" style={{ marginTop: 12 }}>
            <h2>Certifications</h2>
            <div className="v2-certs">
              {(certsQuery.data || []).map((cert) => (
                <article className="v2-cert" key={cert.title}>
                  <img src={cert.badge_url || emptyBadge} alt="" />
                  <div>
                    <h3>{cert.title}</h3>
                    <p className="v2-date">{cert.issued_date ? `Issued ${cert.issued_date.replace(',', '')}` : ''}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="v2-section" id="contact">
          <div className="v2-contact">
            <div>
              <h2>Contact</h2>
              <p className="v2-lead">For Salesforce identity work, community login, or a project conversation.</p>
              <ul className="v2-plain">
                {profile?.Email ? <li><a href={`mailto:${profile.Email}`}>{profile.Email}</a></li> : null}
                {profile?.LinkedIn_u__c ? <li><a href={profile.LinkedIn_u__c} target="_blank" rel="noopener noreferrer">{profile.LinkedIn_u__c.replace(/^https?:\/\//, '')}</a></li> : null}
                {profile?.GitHub_u__c ? <li><a href={profile.GitHub_u__c} target="_blank" rel="noopener noreferrer">{profile.GitHub_u__c.replace(/^https?:\/\//, '')}</a></li> : null}
                <li>{profile?.MailingAddress ? `${profile.MailingAddress.city}, India` : 'Mohali, India'}</li>
              </ul>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="v2-shell v2-footer">
        <span>Vishal Das · Portfolio v2</span>
        <a href={PORTFOLIO_VERSION === 'v2' ? '/v1' : '/'}>
          {PORTFOLIO_VERSION === 'v2' ? 'Open previous site' : 'Open current site'}
        </a>
      </footer>
    </div>
  )
}

function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  function handleChange(event) {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setError('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError('Add a name, email, and message, then send again.')
      return
    }
    setStatus('sending')
    try {
      await sendMessage(formData)
      setFormData({ name: '', email: '', message: '' })
      setStatus('sent')
    } catch {
      setStatus('idle')
      setError('The message did not send. Try again in a moment.')
    }
  }

  return (
    <form className="v2-form" onSubmit={handleSubmit}>
      <label>
        Name
        <input name="name" type="text" autoComplete="name" value={formData.name} onChange={handleChange} required />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" value={formData.email} onChange={handleChange} required />
      </label>
      <label>
        Message
        <textarea name="message" rows="4" value={formData.message} onChange={handleChange} required />
      </label>
      {error ? <p className="v2-error">{error}</p> : null}
      {status === 'sent' ? <p className="v2-ok">Message sent. I will reply by email.</p> : null}
      <button className="v2-btn v2-btn-primary" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending message' : 'Send message'}
      </button>
    </form>
  )
}

export default V2App
