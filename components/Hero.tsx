import styles from '@/styles/Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.heroContainer}`}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Your Complete
            <span className={styles.gradientText}> PDF Solution</span>
          </h1>
          <p className={styles.heroDescription}>
            Transform, edit, and optimize your PDF documents with our powerful suite of tools.
            Fast, secure, and completely free.
          </p>
          <div className={styles.heroButtons}>
            <button className={styles.primaryButton}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 2L12.5 7.5L18 8.5L14 12.5L15 18L10 15.5L5 18L6 12.5L2 8.5L7.5 7.5L10 2Z" fill="currentColor"/>
              </svg>
              Start Free
            </button>
            <button className={styles.secondaryButton}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 5L13 10L8 15V5Z" fill="currentColor"/>
              </svg>
              Watch Demo
            </button>
          </div>
          <div className={styles.heroStats}>
            <div className={styles.stat}>
              <div className={styles.statNumber}>10M+</div>
              <div className={styles.statLabel}>Users</div>
            </div>
            <div className={styles.stat}>
              <div className={styles.statNumber}>50M+</div>
              <div className={styles.statLabel}>Files Processed</div>
            </div>
            <div className={styles.stat}>
              <div className={styles.statNumber}>25+</div>
              <div className={styles.statLabel}>Tools</div>
            </div>
          </div>
        </div>

        <div className={styles.heroImage}>
          <div className={styles.floatingCard + ' ' + styles.card1}>
            <svg width="200" height="250" viewBox="0 0 200 250" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="200" height="250" rx="12" fill="url(#card1Gradient)"/>
              <rect x="20" y="20" width="160" height="20" rx="4" fill="white" fillOpacity="0.3"/>
              <rect x="20" y="50" width="120" height="15" rx="4" fill="white" fillOpacity="0.2"/>
              <rect x="20" y="75" width="140" height="15" rx="4" fill="white" fillOpacity="0.2"/>
              <rect x="20" y="100" width="100" height="15" rx="4" fill="white" fillOpacity="0.2"/>
              <circle cx="100" cy="170" r="40" fill="white" fillOpacity="0.2"/>
              <path d="M100 150L110 170L100 190L90 170L100 150Z" fill="white" fillOpacity="0.4"/>
              <defs>
                <linearGradient id="card1Gradient" x1="0" y1="0" x2="200" y2="250">
                  <stop offset="0%" stopColor="#667eea"/>
                  <stop offset="100%" stopColor="#764ba2"/>
                </linearGradient>
              </defs>
            </svg>
          </div>

          <div className={styles.floatingCard + ' ' + styles.card2}>
            <svg width="180" height="220" viewBox="0 0 180 220" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="180" height="220" rx="12" fill="url(#card2Gradient)"/>
              <circle cx="90" cy="70" r="30" fill="white" fillOpacity="0.3"/>
              <rect x="30" y="120" width="120" height="12" rx="6" fill="white" fillOpacity="0.3"/>
              <rect x="40" y="145" width="100" height="10" rx="5" fill="white" fillOpacity="0.2"/>
              <rect x="50" y="165" width="80" height="10" rx="5" fill="white" fillOpacity="0.2"/>
              <defs>
                <linearGradient id="card2Gradient" x1="0" y1="0" x2="180" y2="220">
                  <stop offset="0%" stopColor="#f093fb"/>
                  <stop offset="100%" stopColor="#f5576c"/>
                </linearGradient>
              </defs>
            </svg>
          </div>

          <div className={styles.floatingCard + ' ' + styles.card3}>
            <svg width="160" height="200" viewBox="0 0 160 200" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="160" height="200" rx="12" fill="url(#card3Gradient)"/>
              <rect x="20" y="30" width="120" height="60" rx="8" fill="white" fillOpacity="0.3"/>
              <rect x="20" y="110" width="120" height="15" rx="4" fill="white" fillOpacity="0.2"/>
              <rect x="20" y="135" width="90" height="15" rx="4" fill="white" fillOpacity="0.2"/>
              <rect x="20" y="160" width="100" height="15" rx="4" fill="white" fillOpacity="0.2"/>
              <defs>
                <linearGradient id="card3Gradient" x1="0" y1="0" x2="160" y2="200">
                  <stop offset="0%" stopColor="#4facfe"/>
                  <stop offset="100%" stopColor="#00f2fe"/>
                </linearGradient>
              </defs>
            </svg>
          </div>

          <div className={styles.floatingIcon + ' ' + styles.icon1}>
            <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="30" cy="30" r="30" fill="url(#icon1Gradient)"/>
              <path d="M20 30L27 37L40 24" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
              <defs>
                <linearGradient id="icon1Gradient" x1="0" y1="0" x2="60" y2="60">
                  <stop offset="0%" stopColor="#43e97b"/>
                  <stop offset="100%" stopColor="#38f9d7"/>
                </linearGradient>
              </defs>
            </svg>
          </div>

          <div className={styles.floatingIcon + ' ' + styles.icon2}>
            <svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="25" cy="25" r="25" fill="url(#icon2Gradient)"/>
              <path d="M25 15V35M15 25H35" stroke="white" strokeWidth="3" strokeLinecap="round"/>
              <defs>
                <linearGradient id="icon2Gradient" x1="0" y1="0" x2="50" y2="50">
                  <stop offset="0%" stopColor="#fa709a"/>
                  <stop offset="100%" stopColor="#fee140"/>
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
