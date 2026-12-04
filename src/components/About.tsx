import { motion } from 'framer-motion';
import { profile } from '../data/portfolio';
import { EASE, SectionHeading, Tilt } from './fx';

const aboutParagraphs = [
  "A pre-final-year Integrated M.Sc. Data Science student at Thiagarajar College of Engineering, with interests in Machine Learning, Data Analytics, Security, and Enterprise Data Management. Former AI/ML Intern at ChainSys Software Exports, where I gained hands-on experience in ERP systems, data migration, and integration while developing a domain-independent anomaly detection framework.",
  "I consider communication and teamwork among my strengths, and enjoy collaborating with people and learning from different perspectives. I'm looking forward to applying my existing skills, learning from experienced teams, adapting to new technologies and growing through real-world engineering challenges.",
];

export default function About() {
  const facts = [
    { k: 'Education', v: 'Integrated M.Sc. Data Science', s: 'Thiagarajar College of Engineering · CGPA 8.13' },
    { k: 'Experience', v: 'Former AI/ML Intern', s: 'ChainSys Software Exports' },
    { k: 'Programming', v: 'C++ · Python · Java', s: 'Languages I enjoy working with' },
    { k: 'Based in', v: profile.location, s: 'India' },
  ];

  const interests = ['Machine Learning', 'DBMS', 'Cybersecurity', 'ERP Systems'];

  return (
    <>
      <SectionHeading kicker="BEYOND THE DATA" title="About Me" />
      <div className="gutter grid items-start gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-12">
        <motion.div
          className="mx-auto w-full max-w-sm lg:sticky lg:top-24 lg:max-w-[30rem]"
          initial={{ opacity: 0, scale: 0.88, filter: 'blur(12px)' }}
          whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 1.2, ease: EASE }}
        >
          <Tilt max={5} className="rounded-2xl">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl ring-1 ring-white/10">
              <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_30%,#5a0b1b,#14060a_60%,#07070a)]" />
              <div className="absolute inset-0 opacity-50 [background-image:repeating-linear-gradient(90deg,rgba(255,255,255,0.03)_0px,rgba(255,255,255,0.03)_1px,transparent_1px,transparent_28px)]" />
              <img
                src="/assets/portrait-720.webp"
                srcSet={profile.portrait.srcSet}
                sizes="(max-width: 1024px) 90vw, 34vw"
                alt={profile.portrait.alt}
                loading="lazy"
                className="absolute bottom-0 left-1/2 h-[92%] w-auto max-w-none -translate-x-1/2 object-contain object-bottom"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/90 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                <div>
                  <p className="text-[10px] font-bold tracking-[0.3em] text-crimson-2">STARRING</p>
                  <p className="font-display text-3xl leading-none text-bone">{profile.displayName}</p>
                </div>
                <span className="rounded border border-white/30 px-1.5 text-[10px] font-bold text-bone">S01–S05</span>
              </div>
            </div>
          </Tilt>
        </motion.div>

        <div>
          <div className="mb-5 space-y-3">
            <p className="text-xs font-semibold tracking-[0.12em] text-smoke sm:text-sm">
              2023 – 2028 <span className="px-1.5 text-crimson-2">·</span> Integrated M.Sc. Data Science <span className="px-1.5 text-crimson-2">·</span> 4 Projects <span className="px-1.5 text-crimson-2">·</span> CGPA 8.13
            </p>
            <p className="text-sm font-semibold tracking-wide text-crimson-2 sm:text-base">
              Data Science <span className="px-1.5 text-smoke">•</span> AI / ML <span className="px-1.5 text-smoke">•</span> Data Analytics
            </p>
          </div>
          <motion.div
            className="space-y-4 text-[15px] leading-7 text-bone sm:text-base sm:leading-8"
            initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: EASE }}
          >
            {aboutParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
            <p>
              Beyond academics, I have actively taken up leadership and team responsibilities as <strong className="font-semibold text-bone">Task Force Lead at IETSC – IUCEE EWB TCE Student Chapter</strong> and <strong className="font-semibold text-bone">SPARK Representative at the TCE Student Research Council</strong>. I am also an <strong className="font-semibold text-bone">NCC B and C Certificate holder</strong> and a <strong className="font-semibold text-bone">member of the TCE basketball team</strong>. These experiences have strengthened my leadership, discipline, collaboration, and sense of responsibility.
            </p>
          </motion.div>
          <p className="mt-4 text-sm text-mist">— {profile.fullName}</p>

          <motion.dl
            className="mt-8 grid gap-px overflow-hidden rounded-xl bg-white/10 sm:grid-cols-2"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            transition={{ staggerChildren: 0.08 }}
          >
            {facts.map((f) => (
              <motion.div
                key={f.k}
                className="bg-ink-2 p-5"
                variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } }}
              >
                <dt className="text-[10px] font-bold uppercase tracking-[0.28em] text-smoke">{f.k}</dt>
                <dd className="mt-2 text-base font-semibold text-bone">{f.v}</dd>
                <dd className="mt-0.5 text-xs text-mist">{f.s}</dd>
              </motion.div>
            ))}
          </motion.dl>

          <div className="mt-8">
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.28em] text-smoke">Interests</p>
            <div className="flex flex-wrap gap-2">
              {interests.map((interest) => (
                <span key={interest} className="glass rounded-full px-3 py-1.5 text-xs font-medium text-bone">
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
