import { Suspense, useState } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'

import CircularGallery from './components/CircularGallery'
import Lanyard from './components/Lanyard'

const modelName = 'Dhruti Patel'

const navLinks = [
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

const heroImage =
  'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=2200&q=90'

const portfolioImages = [
  {
    src: 'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?auto=format&fit=crop&w=1000&q=85',
    alt: 'Editorial model portrait in soft daylight',
    category: 'Editorial',
    brand: 'Vogue India',
  },
  {
    src: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=1000&q=85',
    alt: 'Fashion portrait with direct gaze',
    category: 'Beauty',
    brand: 'MAC Cosmetics',
  },
  {
    src: 'https://images.unsplash.com/photo-1585408641691-2500a721af54?auto=format&fit=crop&w=1000&q=85',
    alt: 'Minimal beauty editorial portrait',
    category: 'Editorial',
    brand: 'Harper\'s Bazaar',
  },
  {
    src: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1000&q=85',
    alt: 'Close crop fashion headshot',
    category: 'Beauty',
    brand: 'Chanel Beauty',
  },
  {
    src: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1000&q=85',
    alt: 'Model in structured editorial styling',
    category: 'Editorial',
    brand: 'Zara Campaign',
  },
  {
    src: 'https://images.unsplash.com/photo-1778242922564-2d41b033aa92?auto=format&fit=crop&w=1000&q=85',
    alt: 'Clean studio model portrait',
    category: 'Runway',
    brand: 'Lakmé Fashion Week',
  },
  {
    src: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1000&q=85',
    alt: 'Black and white fashion pose',
    category: 'Runway',
    brand: 'Paris Lookbook',
  },
  {
    src: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=1000&q=85',
    alt: 'Natural light portrait for a fashion book',
    category: 'Beauty',
    brand: 'Estée Lauder',
  },
  {
    src: 'https://images.unsplash.com/photo-1779911915323-006b1029133b?auto=format&fit=crop&w=1000&q=85',
    alt: 'Full length editorial fashion image',
    category: 'Runway',
    brand: 'Milan Show',
  },
]

const measurements = [
  ['Height', '5\'9"'],
  ['Bust', '32"'],
  ['Waist', '24"'],
  ['Hips', '34"'],
  ['Hair', 'Brown'],
  ['Eyes', 'Hazel'],
]

const galleryItems = portfolioImages.map((image) => ({
  image: image.src,
  text: `${image.brand} — ${image.category}`,
  category: image.category,
}))

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
  },
}

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
}

const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
}

const titleContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
    },
  },
}

const titleWord = {
  hidden: { y: '60%', opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
}

function AnimatedTitle({ children, className = '' }) {
  const words = String(children).split(' ')

  return (
    <motion.span
      className={`block ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.65 }}
      variants={titleContainer}
    >
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="inline-block overflow-hidden align-bottom">
          <motion.span className="inline-block pr-2" variants={titleWord}>
            {word}
          </motion.span>
        </span>
      ))}
    </motion.span>
  )
}

function SectionHeading({ eyebrow, title, copy, tone = 'dark' }) {
  const isDark = tone === 'dark'

  return (
    <motion.div
      className="mx-auto mb-12 flex w-full max-w-6xl flex-col gap-8 px-5 sm:px-8 lg:mb-16 lg:flex-row lg:items-end lg:justify-between"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.45 }}
      variants={fadeUp}
    >
      <div>
        <p className={`mb-4 text-xs uppercase ${isDark ? 'text-[#181512]/45' : 'text-[#f8f4ee]/50'}`}>
          {eyebrow}
        </p>
        <h2
          className={`font-serif text-4xl font-medium leading-none sm:text-5xl lg:text-6xl ${isDark ? 'text-[#181512]' : 'text-[#f8f4ee]'
            }`}
        >
          <AnimatedTitle>{title}</AnimatedTitle>
        </h2>
      </div>

      {copy ? (
        <p
          className={`max-w-sm text-sm leading-6 ${isDark ? 'text-[#181512]/58' : 'text-[#f8f4ee]/58'
            }`}
        >
          {copy}
        </p>
      ) : null}
    </motion.div>
  )
}

function App() {
  const { scrollY, scrollYProgress } = useScroll()
  const heroY = useTransform(scrollY, [0, 900], [0, 135])
  const heroScale = useTransform(scrollY, [0, 900], [1, 1.07])
  const heroTitleY = useTransform(scrollY, [0, 650], [0, -60])
  const heroTitleScale = useTransform(scrollY, [0, 650], [1, 0.92])
  const heroImageOpacity = useTransform(scrollY, [0, 760], [1, 0.58])
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.001 })
  const heroNameParts = modelName.split(' ')

  const [activeCategory, setActiveCategory] = useState('All')
  const [showCompCard, setShowCompCard] = useState(false)

  return (
    <main className="min-h-screen bg-[#f6efe6] font-sans text-[#181512]">
      <motion.header
        className="fixed inset-x-0 top-0 z-50 text-[#181512]"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <nav
          className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 text-xs uppercase sm:px-8"
          aria-label="Primary navigation"
        >
          <a href="#home" className="font-serif text-base sm:text-lg normal-case text-[#181512] shrink-0">
            {modelName}
          </a>

          <div className="flex items-center gap-3.5 sm:gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[#181512]/72 transition hover:text-[#181512] text-[10px] sm:text-xs"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
        <motion.div
          className="h-px origin-left bg-[#8f735f]/70"
          style={{ scaleX: progress }}
        />
      </motion.header>

      <section id="home" className="relative isolate min-h-screen overflow-hidden bg-[#17120f]">
        <motion.img
          src={heroImage}
          alt="Fashion model in an editorial pose"
          className="editorial-image absolute inset-0 h-full w-full object-cover object-[25%_center] sm:object-center"
          style={{ y: heroY, scale: heroScale, opacity: heroImageOpacity }}
        />

        <motion.div
          className="absolute inset-0 flex items-center justify-center px-5 text-center text-[#fffaf3]"
          style={{ y: heroTitleY, scale: heroTitleScale }}
          initial="hidden"
          animate="visible"
          variants={titleContainer}
        >
          <h1 className="font-serif text-5xl font-semibold uppercase leading-none sm:text-7xl lg:text-8xl xl:text-9xl">
            {heroNameParts.map((part) => (
              <span key={part} className="block overflow-hidden">
                <motion.span className="block" variants={titleWord}>
                  {part}
                </motion.span>
              </span>
            ))}
          </h1>
        </motion.div>

        <motion.div
          className="absolute bottom-7 left-5 right-5 flex items-center justify-between text-xs uppercase text-[#fffaf3]/78 sm:left-8 sm:right-8"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.7 }}
        >
          <span>Mumbai</span>
          <span>Model Portfolio</span>
        </motion.div>

        {/* Circular Animated Scroll Down Indicator */}
        <motion.a
          href="#portfolio"
          className="absolute bottom-16 left-1/2 z-10 flex h-20 w-20 -translate-x-1/2 items-center justify-center rounded-full border border-[#fffaf3]/16 bg-[#17120f]/35 backdrop-blur-md transition duration-300 hover:border-[#fffaf3]/60 hover:scale-105 active:scale-95 sm:bottom-12 sm:h-24 sm:w-24"
          initial={{ opacity: 0, y: 24, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.svg
            viewBox="0 0 100 100"
            className="absolute inset-0 h-full w-full pointer-events-none"
            animate={{ rotate: 360 }}
            transition={{ duration: 15, ease: 'linear', repeat: Infinity }}
          >
            <path
              id="circlePath"
              d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0"
              fill="none"
            />
            <text className="font-sans text-[7.8px] font-semibold uppercase tracking-[0.19em] fill-[#fffaf3]/80">
              <textPath href="#circlePath" startOffset="0%">
                scroll down • explore portfolio •
              </textPath>
            </text>
          </motion.svg>

          <motion.svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="h-4 w-4 text-[#fffaf3]/80 sm:h-5 sm:w-5"
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2, ease: 'easeInOut', repeat: Infinity }}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
          </motion.svg>
        </motion.a>
      </section>

      <section id="portfolio" className="scroll-mt-[72px] bg-[#f6efe6] pt-10 pb-24 sm:pt-14 sm:pb-32 lg:pt-16 lg:pb-40">
        <SectionHeading
          eyebrow="01"
          title="The Book"
          copy="A curved editorial archive built for motion, drag, and soft scroll momentum."
        />

        {/* Minimal High-Fashion Filter Controls */}
        <motion.div 
          className="mx-auto mb-12 flex flex-wrap justify-center gap-3 px-5 text-[10px] sm:text-xs uppercase tracking-wider"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          {['All', 'Editorial', 'Beauty', 'Runway'].map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 border rounded-full transition-all duration-300 ${
                activeCategory === cat
                  ? 'border-[#181512] bg-[#181512] text-[#fffaf3]'
                  : 'border-[#181512]/15 text-[#181512]/58 hover:border-[#181512]/50 hover:text-[#181512]'
              }`}
              variants={staggerItem}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        <motion.div
          className="relative mx-auto h-[440px] max-w-[92rem] overflow-hidden sm:h-[560px] lg:h-[680px]"
          initial={{ opacity: 0, y: 56, filter: 'blur(14px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <CircularGallery
            items={activeCategory === 'All' ? galleryItems : galleryItems.filter(item => item.category === activeCategory)}
            bend={2.8}
            textColor="#30261f"
            borderRadius={0.035}
            scrollEase={0.035}
            scrollSpeed={2.2}
            font="600 30px Playfair Display"
            fontUrl="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600&display=swap"
          />
        </motion.div>

        <ul className="sr-only">
          {portfolioImages.map((image) => (
            <li key={image.src}>{image.alt}</li>
          ))}
        </ul>
      </section>

      {/* Runway Walk / Cinematic Showreel */}
      <section id="runway" className="scroll-mt-[72px] bg-[#17120f] py-20 text-[#fffaf3] sm:py-28 lg:py-36">
        <SectionHeading
          eyebrow="02"
          title="Runway Walk"
          copy="A dynamic showcase of presence, grace, and catwalk presentation."
          tone="light"
        />
        <div className="mx-auto max-w-6xl px-5 mt-10 sm:px-8">
          <div className="relative aspect-video w-full overflow-hidden bg-[#201712] rounded-lg">
            <video
              className="h-full w-full object-cover"
              src="https://player.vimeo.com/external/435674703.sd.mp4?s=7f7f0e6912304dfefdf4c4cb4e259e8f50438cf9&profile_id=165&oauth2_token_id=57447761"
              autoPlay
              loop
              muted
              playsInline
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between sm:bottom-6 sm:left-6 sm:right-6">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-widest text-[#fffaf3]/60">Lakmé Fashion Week</p>
                <h4 className="font-serif text-lg sm:text-xl mt-0.5">Showstopper Catwalk Walk</h4>
              </div>
              <p className="text-[8px] uppercase tracking-wider text-[#fffaf3]/45">Runway Book — 2026</p>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-[72px] bg-[#e9dfd2] px-5 py-28 sm:px-8 sm:py-36 lg:py-48">
        <SectionHeading
          eyebrow="03"
          title="About Me"
          copy="A passionate model with a love for storytelling through fashion and editorial art."
        />

        <motion.div
          className="mx-auto max-w-6xl"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
        >
          {/* Bio Section */}
          <div className="mb-20 grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16 lg:items-start">
            <motion.div
              className="w-full h-[320px] sm:h-[400px] lg:h-[600px]"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            >
              <Suspense fallback={
                <div className="flex h-full w-full items-center justify-center bg-[#ddd3c4]/50">
                  <span className="text-xs uppercase text-[#181512]/40">Loading 3D...</span>
                </div>
              }>
                <Lanyard
                  position={[0, 0, 9.6]}
                  gravity={[0, -40, 0]}
                  frontImage="/card-front.png"
                  imageFit="cover"
                />
              </Suspense>
            </motion.div>

            <motion.div
              className="flex flex-col justify-center gap-6"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={staggerContainer}
            >
              <motion.h3
                className="font-serif text-3xl font-medium text-[#181512] sm:text-4xl lg:text-5xl"
                variants={staggerItem}
              >
                <AnimatedTitle>Hello, I'm Dhruti</AnimatedTitle>
              </motion.h3>
              <motion.p
                className="text-sm leading-7 text-[#181512]/70 sm:text-base sm:leading-8"
                variants={staggerItem}
              >
                Born and raised in Mumbai, I discovered my love for modeling at the age of seventeen
                when a street photographer captured a candid shot that changed everything. That single
                frame sparked a journey through editorial campaigns, runway shows, and international
                lookbooks.
              </motion.p>
              <motion.p
                className="text-sm leading-7 text-[#181512]/70 sm:text-base sm:leading-8"
                variants={staggerItem}
              >
                I believe that fashion is a language — each pose, texture, and expression tells a
                story waiting to be heard. Whether it's a high-fashion editorial in Milan or a raw,
                natural-light portrait session in a quiet Mumbai lane, I bring the same intensity and
                authenticity to every project.
              </motion.p>
              <motion.p
                className="text-sm leading-7 text-[#181512]/70 sm:text-base sm:leading-8"
                variants={staggerItem}
              >
                When I'm not in front of the camera, you'll find me sketching, exploring vintage
                textile markets, or practicing yoga by the sea. I'm represented by top agencies in
                Mumbai and London, and I'm always open to meaningful creative collaborations.
              </motion.p>
              
              {/* Comp Card Button trigger */}
              <motion.div className="pt-4 no-print" variants={staggerItem}>
                <button
                  onClick={() => setShowCompCard(true)}
                  className="group inline-flex items-center gap-3 border border-[#181512] px-6 py-3 text-[10px] font-bold uppercase tracking-wider text-[#181512] bg-transparent hover:bg-[#181512] hover:text-[#fffaf3] transition-all duration-300 active:scale-98"
                >
                  <span>View Print Comp Card</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </button>
              </motion.div>
            </motion.div>
          </div>

          {/* Measurements */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
            className="no-print"
          >
            <motion.p className="mb-8 text-xs uppercase tracking-widest text-[#181512]/45" variants={staggerItem}>
              Measurements
            </motion.p>
            <dl className="grid grid-cols-2 border-t border-l border-[#181512]/15 sm:grid-cols-3 lg:grid-cols-6">
              {measurements.map(([label, value]) => (
                <motion.div
                  key={label}
                  className="group relative overflow-hidden border-r border-b border-[#181512]/15 bg-transparent p-6 transition-all duration-500 hover:bg-[#fffaf3]"
                  variants={staggerItem}
                >
                  <dt className="relative mb-2 text-[9px] font-bold uppercase tracking-[0.25em] text-[#8f735f]">{label}</dt>
                  <dd className="relative font-serif text-3xl font-light text-[#181512] transition-transform duration-300 group-hover:translate-x-1 sm:text-4xl">
                    {value}
                  </dd>
                </motion.div>
              ))}
            </dl>
          </motion.div>
        </motion.div>
      </section>

      <footer
        id="contact"
        className="scroll-mt-[72px] bg-[#17120f] px-5 py-24 text-[#fffaf3] sm:px-8 sm:py-32 lg:py-40"
      >
        <motion.div
          className="mx-auto flex max-w-6xl flex-col gap-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          variants={fadeUp}
        >
          <p className="text-xs uppercase text-[#fffaf3]/45">03 Contact</p>

          <a
            href="mailto:booking@example.com?subject=Booking%20Inquiry%20for%20Dhruti%20Patel"
            className="origin-left font-serif text-5xl font-medium uppercase leading-none text-[#fffaf3] transition duration-500 hover:scale-[1.015] hover:text-[#c8ad95] sm:text-7xl lg:text-8xl"
          >
            <AnimatedTitle>Booking Inquiries</AnimatedTitle>
          </a>

          <div className="flex flex-col gap-4 text-sm uppercase text-[#fffaf3]/55 sm:flex-row sm:items-center sm:justify-between">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-[#fffaf3]"
            >
              Instagram
            </a>
            <a href="#home" className="transition hover:text-[#fffaf3]">
              Back to top
            </a>
          </div>
        </motion.div>
      </footer>

      {/* Printable Comp Card Modal */}
      {showCompCard && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#17120f]/80 p-4 backdrop-blur-sm no-print">
          <div className="relative flex max-h-[90vh] w-full max-w-3xl flex-col bg-[#f6efe6] shadow-2xl overflow-y-auto rounded-lg">
            
            {/* Modal Actions */}
            <div className="flex items-center justify-between border-b border-[#181512]/10 px-6 py-4">
              <span className="font-serif text-[10px] uppercase tracking-wider text-[#8f735f]">Digital Comp Card</span>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => window.print()}
                  className="flex items-center gap-2 border border-[#181512] bg-[#181512] px-4 py-1 text-[9px] font-bold uppercase tracking-wider text-[#fffaf3] hover:bg-transparent hover:text-[#181512] transition duration-300 active:scale-95"
                >
                  Print Card
                </button>
                <button
                  onClick={() => setShowCompCard(false)}
                  className="text-[9px] font-bold uppercase tracking-wider text-[#181512]/60 hover:text-[#181512]"
                >
                  Close
                </button>
              </div>
            </div>

            {/* Printable Card Area */}
            <div className="comp-card-modal-content p-6 flex flex-col md:flex-row gap-6 bg-[#fffaf3]">
              
              {/* Left Column: Portrait */}
              <div className="flex-1">
                <img
                  src="/card-front.png"
                  alt="Dhruti Patel Portrait"
                  className="w-full aspect-[3/4] object-cover border border-[#181512]/10"
                />
              </div>

              {/* Right Column: Details & Polas */}
              <div className="flex-1 flex flex-col justify-between gap-4">
                <div>
                  <h2 className="font-serif text-2xl font-semibold uppercase tracking-wider text-[#181512]">{modelName}</h2>
                  <p className="text-[9px] uppercase tracking-widest text-[#8f735f] mt-0.5">Professional Fashion Model</p>
                </div>

                {/* Polas Grid */}
                <div className="grid grid-cols-2 gap-2 my-1">
                  <img src={portfolioImages[0].src} className="aspect-square object-cover w-full" alt="Pola 1" />
                  <img src={portfolioImages[1].src} className="aspect-square object-cover w-full" alt="Pola 2" />
                  <img src={portfolioImages[2].src} className="aspect-square object-cover w-full" alt="Pola 3" />
                  <img src={portfolioImages[3].src} className="aspect-square object-cover w-full" alt="Pola 4" />
                </div>

                {/* Print Stats */}
                <div className="border-t border-[#181512]/15 pt-3">
                  <h4 className="text-[8px] font-bold uppercase tracking-widest text-[#8f735f] mb-2">Measurements</h4>
                  <dl className="grid grid-cols-3 gap-y-2.5 gap-x-2 text-xs">
                    {measurements.map(([label, value]) => (
                      <div key={label} className="flex flex-col border-b border-[#181512]/5 pb-0.5">
                        <dt className="text-[8px] uppercase tracking-wider text-[#181512]/50">{label}</dt>
                        <dd className="font-medium text-[#181512] mt-0.5">{value}</dd>
                      </div>
                    ))}
                    <div className="flex flex-col border-b border-[#181512]/5 pb-0.5">
                      <dt className="text-[8px] uppercase tracking-wider text-[#181512]/50">Agency</dt>
                      <dd className="font-medium text-[#181512] mt-0.5">Glance</dd>
                    </div>
                  </dl>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}
    </main>
  )
}

export default App
