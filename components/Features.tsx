import styles from '@/styles/Features.module.css'

const features = [
  {
    id: 1,
    title: 'Lightning Fast',
    description: 'Process your files in seconds with our optimized algorithms',
    icon: (
      <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="30" cy="30" r="30" fill="url(#lightning)"/>
        <path d="M35 15L20 32H30L25 45L40 28H30L35 15Z" fill="white"/>
        <defs>
          <linearGradient id="lightning" x1="0" y1="0" x2="60" y2="60">
            <stop offset="0%" stopColor="#667eea"/>
            <stop offset="100%" stopColor="#764ba2"/>
          </linearGradient>
        </defs>
      </svg>
    )
  },
  {
    id: 2,
    title: 'Bank-Level Security',
    description: 'Your files are encrypted and automatically deleted after processing',
    icon: (
      <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="30" cy="30" r="30" fill="url(#security)"/>
        <path d="M30 10L45 18V28C45 38 37.5 46 30 50C22.5 46 15 38 15 28V18L30 10Z" fill="white" fillOpacity="0.3"/>
        <path d="M25 30L28 33L35 26" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <defs>
          <linearGradient id="security" x1="0" y1="0" x2="60" y2="60">
            <stop offset="0%" stopColor="#43e97b"/>
            <stop offset="100%" stopColor="#38f9d7"/>
          </linearGradient>
        </defs>
      </svg>
    )
  },
  {
    id: 3,
    title: 'Cloud Based',
    description: 'Access your tools anywhere, anytime. No installation required',
    icon: (
      <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="30" cy="30" r="30" fill="url(#cloud)"/>
        <path d="M45 35C45 38.866 41.866 42 38 42H22C18.134 42 15 38.866 15 35C15 31.134 18.134 28 22 28C22 22.477 26.477 18 32 18C37.523 18 42 22.477 42 28C43.657 28 45 29.343 45 31V35Z" fill="white" fillOpacity="0.9"/>
        <defs>
          <linearGradient id="cloud" x1="0" y1="0" x2="60" y2="60">
            <stop offset="0%" stopColor="#4facfe"/>
            <stop offset="100%" stopColor="#00f2fe"/>
          </linearGradient>
        </defs>
      </svg>
    )
  },
  {
    id: 4,
    title: 'All Devices',
    description: 'Works perfectly on desktop, tablet, and mobile devices',
    icon: (
      <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="30" cy="30" r="30" fill="url(#devices)"/>
        <rect x="15" y="20" width="30" height="20" rx="2" fill="white" fillOpacity="0.3"/>
        <rect x="22" y="25" width="10" height="15" rx="1" fill="white" fillOpacity="0.9"/>
        <circle cx="27" cy="37" r="1" fill="#667eea"/>
        <defs>
          <linearGradient id="devices" x1="0" y1="0" x2="60" y2="60">
            <stop offset="0%" stopColor="#f093fb"/>
            <stop offset="100%" stopColor="#f5576c"/>
          </linearGradient>
        </defs>
      </svg>
    )
  }
]

export default function Features() {
  return (
    <section className={styles.features} id="features">
      <div className={`container ${styles.featuresContainer}`}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>
            Why Choose <span className={styles.gradientText}>Our Platform</span>
          </h2>
          <p className={styles.sectionDescription}>
            We provide the best experience with cutting-edge technology and security
          </p>
        </div>

        <div className={styles.featuresGrid}>
          {features.map((feature, index) => (
            <div
              key={feature.id}
              className={styles.featureCard}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={styles.featureIcon}>
                {feature.icon}
              </div>
              <h3 className={styles.featureTitle}>{feature.title}</h3>
              <p className={styles.featureDescription}>{feature.description}</p>
            </div>
          ))}
        </div>

        <div className={styles.ctaSection}>
          <div className={styles.ctaContent}>
            <h2 className={styles.ctaTitle}>Ready to get started?</h2>
            <p className={styles.ctaDescription}>
              Join millions of users who trust our platform for their PDF needs
            </p>
            <button className={styles.ctaButton}>
              Start Using Free
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 10H15M15 10L10 5M15 10L10 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
          <div className={styles.ctaIllustration}>
            <svg width="400" height="300" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="200" cy="150" r="120" fill="url(#ctaGradient1)" opacity="0.2"/>
              <circle cx="200" cy="150" r="80" fill="url(#ctaGradient2)" opacity="0.3"/>
              <rect x="160" y="100" width="80" height="100" rx="8" fill="url(#ctaGradient3)"/>
              <circle cx="200" cy="130" r="15" fill="white" opacity="0.5"/>
              <rect x="175" y="160" width="50" height="5" rx="2.5" fill="white" opacity="0.7"/>
              <rect x="175" y="175" width="40" height="5" rx="2.5" fill="white" opacity="0.6"/>
              <defs>
                <linearGradient id="ctaGradient1" x1="80" y1="30" x2="320" y2="270">
                  <stop offset="0%" stopColor="#667eea"/>
                  <stop offset="100%" stopColor="#764ba2"/>
                </linearGradient>
                <linearGradient id="ctaGradient2" x1="120" y1="70" x2="280" y2="230">
                  <stop offset="0%" stopColor="#f093fb"/>
                  <stop offset="100%" stopColor="#f5576c"/>
                </linearGradient>
                <linearGradient id="ctaGradient3" x1="160" y1="100" x2="240" y2="200">
                  <stop offset="0%" stopColor="#4facfe"/>
                  <stop offset="100%" stopColor="#00f2fe"/>
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
