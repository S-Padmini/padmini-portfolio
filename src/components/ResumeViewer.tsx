import { useState } from 'react';
import { motion } from 'framer-motion';
import { profile } from '../data/portfolio';
import { EASE, Magnetic, SectionHeading } from './fx';

const education = [
  { school: 'Thiagarajar College of Engineering, Madurai', period: '2023 – 2028', qualification: 'Integrated M.Sc Data Science', score: 'CGPA 8.13' },
  { school: 'Bell Matric Higher Secondary School, Tirunelveli', period: '2022 – 2023', qualification: 'Higher Secondary (XII)', score: '88%' },
];

const experience = [
  {
    role: 'AI/ML Intern', company: 'ChainSys Software Exports Private Limited', period: 'June 2026 – November 2026',
    points: ['Gained hands-on exposure to ChainSys Smart Data Platform, ERP, data migration, and integration while developing a domain-independent anomaly detection framework.'],
  },
  {
    role: 'Data Visualization Intern', company: 'Infosys Springboard Virtual Internship', period: 'August 2025 – October 2025',
    points: ['Developed a Global Income Inequality Dashboard using Python, EDA, Pandas, Power BI, Plotly, and Firebase.'],
  },
  {
    role: 'AI Sprint Internship for Future Engineers', company: '', period: 'June 2025',
    points: ['Built a customer satisfaction machine learning classifier using Python, Scikit-learn, Random Forest, Flask, and REST APIs. Worked on data preprocessing, feature engineering, model training, and evaluation.'],
  },
];

const projects = [
  { title: 'Anomaly Detection Framework', duration: '5 Months', stack: 'Python, PyOD, FastAPI, React, Groq, SHAP' },
  { title: 'Sanitation Workers Safety Assistance System', duration: '3 Months', stack: 'IoT Sensors, Microcontrollers, Wireless Communication, Cloud Monitoring' },
  { title: 'Goniosafe – Gonioscopic Lens Disinfection System', duration: '15 Days', stack: 'ESP32, Embedded Systems, LED Alerts, 3D Printing' },
  { title: 'Track2Crack – Placement Readiness Platform', duration: '4 Months · Ongoing', stack: 'Web Development, Database Management' },
];

const skills = [
  ['Languages', 'Java (Primary), Python, C++, C'],
  ['Frontend', 'HTML, CSS, JavaScript, React'],
  ['Backend', 'Node.js, Express.js, REST APIs'],
  ['Infra & Tools', 'Git, GitHub, VS Code, Jupyter Notebook, Postman'],
  ['Databases', 'DBMS, SQL, MySQL, MongoDB'],
  ['CS Fundamentals', 'Data Structures & Algorithms, OOP, Operating Systems, Computer Networks, Software Engineering'],
  ['Interests', 'Machine Learning, Security, ERP Systems'],
];

const achievements = [
  'Top 5 Finalist – SAMVED Hackathon 2025',
  'Certificate of Appreciation – SPARK Representative, Student Research Council (2025–2026)',
  'Third Place – Data Science Treasure Hunt (April 2026)',
  'Certificate of Excellence – Task Force Lead, IETSC – IUCEE EWB TCE Student Chapter',
  'Hindi Language Proficiency – All Eight Levels Completed',
  'NCC – B and C Certificate Holder | Grade A | Sergeant',
  'Zone Winner – Anna University Zonal Basketball Tournament (2024–2025)',
];

const certifications = [
  ['Introduction to Networking', 'NVIDIA', 'November 2026'],
  ['AI for All: From Basics to GenAI Practice', 'NVIDIA', 'November 2026'],
  ['Data Science', 'Infosys Springboard', 'May 2025'],
  ['Human Resources Analytics', 'University of California, Irvine • Coursera', 'January 2024'],
  ['Cyber Job Simulation', 'Deloitte • Forage', 'March 2026'],
  ['Generative AI: Introduction and Applications', 'IBM • Coursera', 'March 2024'],
  ['Getting Started with Enterprise Data Science', 'IBM', 'June 2024'],
  ['Database Management System – Science Graduates', 'Infosys Springboard', 'June 2025'],
  ['Leading Teams', 'University of Michigan • Coursera', 'March 2024'],
  ['Influencing People', 'University of Michigan • Coursera', 'March 2024'],
];

/** THE FULL STORY — a designed resume preview plus view / download actions. */
export default function ResumeSection() {
  return (
    <>
      <SectionHeading kicker="The screenplay" title="My Complete Story" />
      <div className="gutter grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 60, rotateX: 10 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 1.1, ease: EASE }}
          style={{ transformPerspective: 1600 }}
        >
          <CollapsibleSheet />
        </motion.div>

        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="font-serif text-3xl italic leading-tight text-bone">Everything, on one page.</p>
          <p className="mt-3 text-sm leading-relaxed text-mist">
            Education, experience, projects, achievements and 10 certifications — view it here or take a copy with you.
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <Magnetic className="w-full">
              <a
                href={profile.resumePdf}
                target="_blank"
                rel="noreferrer"
                data-cursor="view"
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-bone px-6 text-[15px] font-bold text-ink transition hover:bg-white"
              >
                ▶ View Resume
              </a>
            </Magnetic>
            <Magnetic className="w-full">
              <a
                href={profile.resumePdf}
                download="S_PADMINI_SWARANAM_RESUME.pdf"
                data-cursor="link"
                className="glass flex min-h-12 w-full items-center justify-center gap-2 rounded-md px-6 text-[15px] font-semibold text-bone transition hover:bg-white/15"
              >
                ⤓ Download Resume
              </a>
            </Magnetic>
          </div>
          <dl className="mt-8 grid grid-cols-3 gap-px overflow-hidden rounded-xl bg-white/10 text-center">
            {[
              { v: education[0].score.replace('CGPA ', ''), k: 'CGPA' },
              { v: String(projects.length), k: 'Projects' },
              { v: String(certifications.length), k: 'Certs' },
            ].map((s) => (
              <div key={s.k} className="bg-ink-2 px-2 py-4">
                <dd className="font-display text-3xl leading-none text-bone">{s.v}</dd>
                <dt className="mt-1 text-[10px] font-bold uppercase tracking-[0.2em] text-smoke">{s.k}</dt>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </>
  );
}

/** On phones the sheet starts as a teaser so the page keeps its pace; desktop shows it in full. */
function CollapsibleSheet() {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <div className={`overflow-hidden transition-[max-height] duration-700 ease-[var(--ease-cine)] md:max-h-none ${open ? 'max-h-[6000px]' : 'max-h-[560px]'}`}>
        <ResumeSheet />
      </div>
      {!open && (
        <div className="absolute inset-x-0 bottom-0 flex h-48 items-end justify-center rounded-b-2xl bg-gradient-to-t from-ink via-ink/85 to-transparent pb-4 md:hidden">
          <button type="button" onClick={() => setOpen(true)} className="glass min-h-11 rounded-full px-5 text-sm font-semibold text-bone">
            Read the full story ↓
          </button>
        </div>
      )}
    </div>
  );
}

function H({ children }: { children: string }) {
  return <h4 className="mb-3 mt-7 border-b border-white/10 pb-1.5 text-[10px] font-bold uppercase tracking-[0.3em] text-crimson-2 first:mt-0">{children}</h4>;
}

export function ResumeSheet() {
  return (
    <article className="relative overflow-hidden rounded-2xl bg-[linear-gradient(180deg,#121218,#0c0c11)] p-6 ring-1 ring-white/10 sm:p-10">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-crimson-2/70 to-transparent" />
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <p className="text-[10px] font-bold tracking-[0.34em] text-smoke">STARRING</p>
          <h3 className="mt-1 font-display text-[clamp(1.9rem,4.4vw,3.2rem)] leading-[0.9] tracking-wide text-bone">{profile.fullName}</h3>
        </div>
        <div className="text-xs leading-relaxed text-mist sm:text-right">
          <a href={`mailto:${profile.email}`} className="block hover:text-bone">{profile.email}</a>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="hover:text-bone">LinkedIn ↗</a>
          {profile.links.github && <>{' · '}<a href={profile.links.github} target="_blank" rel="noreferrer" className="hover:text-bone">GitHub ↗</a></>}
        </div>
      </header>

      <div className="grid gap-x-10 md:grid-cols-[1.4fr_1fr]">
        <div>
          <H>Education</H>
          {education.map((e) => (
            <div key={e.school} className="mb-4">
              <div className="flex flex-wrap justify-between gap-x-3">
                <p className="text-sm font-semibold text-bone">{e.school}</p>
                <p className="text-xs text-smoke">{e.period}</p>
              </div>
              <p className="text-xs text-mist">{e.qualification} · <span className="text-bone/80">{e.score}</span></p>
            </div>
          ))}

          <H>Work Experience</H>
          {experience.map((x) => (
            <div key={`${x.role}-${x.period}`} className="mb-4">
              <div className="flex flex-wrap justify-between gap-x-3">
                <p className="text-sm font-semibold text-bone">{x.role}{x.company ? ` | ${x.company}` : ''}</p>
                <p className="text-xs text-smoke">{x.period}</p>
              </div>
              <ul className="mt-2 space-y-1.5">
                {x.points.map((p) => <li key={p} className="flex gap-2 text-xs leading-relaxed text-mist"><span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-crimson-2" />{p}</li>)}
              </ul>
            </div>
          ))}

          <H>Projects</H>
          {projects.map((p) => (
            <div key={p.title} className="mb-3">
              <div className="flex flex-wrap justify-between gap-x-3">
                <p className="text-sm font-semibold text-bone">{p.title}</p>
                <p className="text-xs text-smoke">{p.duration}</p>
              </div>
              <p className="text-xs text-mist">{p.stack}</p>
            </div>
          ))}
        </div>

        <div>
          <H>Skills</H>
          <div className="space-y-2">
            {skills.map(([domain, list]) => (
              <p key={domain} className="text-xs leading-relaxed text-mist"><span className="font-semibold text-bone">{domain}: </span>{list}</p>
            ))}
          </div>

          <H>Achievements</H>
          <ul className="space-y-2">
            {achievements.map((item) => <li key={item} className="text-xs leading-relaxed text-mist">{item}</li>)}
          </ul>

          <H>Certifications · 10 Certified Courses</H>
          <ol className="space-y-2">
            {certifications.map(([name, issuer, date], index) => (
              <li key={name} className="text-xs leading-relaxed text-mist">
                <span className="font-semibold text-bone">{index + 1}. {name}</span><br />{issuer} · {date}
              </li>
            ))}
          </ol>
          <a href="/certificates/certified_courses.pdf" target="_blank" rel="noreferrer" data-cursor="link" className="mt-4 inline-flex min-h-8 items-center rounded-full border border-[#d9b46a]/40 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#d9b46a] transition hover:border-[#d9b46a] hover:bg-[#d9b46a]/10">
            View Certificates ↗
          </a>
        </div>
      </div>
    </article>
  );
}
