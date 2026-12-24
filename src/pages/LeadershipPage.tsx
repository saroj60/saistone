import { Link } from 'react-router-dom';
import { ArrowRight, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { PageSEO } from '../components/PageSEO';
import { useSiteData } from '../context/SiteDataContext';

export function LeadershipPage() {
  const { leadership: LEADERSHIP } = useSiteData();
  return (
    <div className="bg-white">
      <PageSEO
        title="Leadership Team | SAI STONE HR Consultancy"
        description="Meet Indrajit Kumar Yadav, Kamal Kumar Yadav, Ranjit Kumar Yadav, Dr. Dev K. Dangol, and Monika Khadka — leading SAI STONE across UAE, Nepal, and India."
        keywords="Indrajit Kumar Yadav, Kamal Kumar Yadav, SAI STONE Leadership, HR Consultancy Management Abu Dhabi"
        image="/images/hero-leadership.jpg"
      />
      <PageHero
        eyebrow="Our Leadership"
        title="Visionaries Guiding SAI STONE"
        subtitle="Meet the experienced executives leading our cross-border recruitment operations across the United Arab Emirates, Nepal, and India."
        backgroundImage="/images/hero-leadership.jpg"
        backgroundAlt="Modern corporate headquarters lobby and glass atrium in Abu Dhabi at dusk"
      />

      <section className="py-20 lg:py-24">
        <div className="container-x">
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {LEADERSHIP.map((leader) => (
              <article
                key={leader.name}
                className={`card-elevated flex flex-col overflow-hidden ${
                  leader.accent
                    ? 'border-gold-400/70 bg-gradient-to-b from-navy-950 to-navy-900 text-white'
                    : ''
                }`}
              >
                {/* Big Portrait Stage */}
                <div
                  className={`relative flex h-72 w-full items-center justify-center overflow-hidden sm:h-80 ${
                    leader.photo ? 'bg-white p-3' : 'bg-gradient-to-br from-navy-900 to-navy-950'
                  }`}
                >
                  {leader.photo ? (
                    <img
                      src={leader.photo}
                      alt={leader.name}
                      className="h-full w-full object-contain object-center transition duration-500 hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center">
                      <div className="flex h-24 w-24 items-center justify-center rounded-3xl border border-gold-400/40 bg-gold-500/15 font-display text-4xl font-semibold text-gold-300">
                        {leader.initials}
                      </div>
                      <span className="mt-3 text-[11px] font-medium uppercase tracking-[0.2em] text-white/50">
                        {leader.region}
                      </span>
                    </div>
                  )}
                  <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-navy-950/85 px-3 py-1 text-xs font-medium text-white shadow-sm">
                    <MapPin className="h-3.5 w-3.5 text-gold-400" />
                    {leader.region}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <h2
                      className={`text-2xl font-semibold leading-snug ${
                        leader.accent ? 'text-white' : 'text-navy-900'
                      }`}
                    >
                      {leader.name}
                    </h2>
                    <p
                      className={`mt-1 text-xs font-semibold uppercase tracking-[0.14em] ${
                        leader.accent ? 'text-gold-300' : 'text-gold-600'
                      }`}
                    >
                      {leader.role}
                    </p>

                    <p
                      className={`mt-4 text-sm leading-relaxed ${
                        leader.accent ? 'text-white/80' : 'text-navy-700/85'
                      }`}
                    >
                      {leader.bio}
                    </p>
                  </div>

                  {(leader.linkedin || leader.email || leader.phone) && (
                    <div
                      className={`mt-6 flex flex-wrap gap-2 border-t pt-4 ${
                        leader.accent ? 'border-white/15' : 'border-navy-900/10'
                      }`}
                    >
                      {leader.linkedin && (
                        <a
                          href={leader.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-gold-500 px-3.5 py-1.5 text-xs font-semibold text-navy-950 transition hover:bg-gold-400"
                        >
                          <Linkedin className="h-3.5 w-3.5" />
                          LinkedIn
                        </a>
                      )}
                      {leader.email && (
                        <a
                          href={`mailto:${leader.email}`}
                          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                            leader.accent
                              ? 'bg-white/10 text-white hover:bg-white/20'
                              : 'bg-slatebg text-navy-900 hover:bg-navy-100'
                          }`}
                        >
                          <Mail className="h-3.5 w-3.5" />
                          Email
                        </a>
                      )}
                      {leader.phone && (
                        <a
                          href={`tel:${leader.phone.replace(/\s+/g, '')}`}
                          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                            leader.accent
                              ? 'bg-white/10 text-white hover:bg-white/20'
                              : 'bg-slatebg text-navy-900 hover:bg-navy-100'
                          }`}
                        >
                          <Phone className="h-3.5 w-3.5" />
                          Call
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 rounded-3xl bg-slatebg p-8 text-center sm:p-10">
            <h3 className="text-2xl font-semibold text-navy-900">
              Speak Directly With Our Executive Team
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-sm text-navy-700/80">
              Whether you need urgent manpower mobilization or want to explore an institutional
              hospitality partnership, our leadership is ready to assist.
            </p>
            <Link to="/contact" className="btn-navy mt-6">
              Schedule a Consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
