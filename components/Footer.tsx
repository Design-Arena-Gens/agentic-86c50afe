import styles from '@/styles/Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerContainer}`}>
        <div className={styles.footerTop}>
          <div className={styles.footerBrand}>
            <div className={styles.logo}>
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="40" height="40" rx="8" fill="url(#footerGradient)"/>
                <path d="M12 12H28V28H12V12Z" fill="white" fillOpacity="0.2"/>
                <path d="M15 16H25M15 20H25M15 24H22" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                <defs>
                  <linearGradient id="footerGradient" x1="0" y1="0" x2="40" y2="40">
                    <stop offset="0%" stopColor="#667eea"/>
                    <stop offset="100%" stopColor="#764ba2"/>
                  </linearGradient>
                </defs>
              </svg>
              <span className={styles.logoText}>PDF<span className={styles.logoAccent}>Tools</span></span>
            </div>
            <p className={styles.brandDescription}>
              The most complete set of tools to work with PDF files. Fast, secure, and easy to use.
            </p>
            <div className={styles.socialLinks}>
              <a href="#" className={styles.socialLink} aria-label="Facebook">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
                </svg>
              </a>
              <a href="#" className={styles.socialLink} aria-label="Twitter">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/>
                </svg>
              </a>
              <a href="#" className={styles.socialLink} aria-label="Instagram">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" xmlns="http://www.w3.org/2000/svg">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
              <a href="#" className={styles.socialLink} aria-label="LinkedIn">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/>
                  <circle cx="4" cy="4" r="2"/>
                </svg>
              </a>
            </div>
          </div>

          <div className={styles.footerLinks}>
            <div className={styles.linkColumn}>
              <h4 className={styles.linkTitle}>Tools</h4>
              <ul className={styles.linkList}>
                <li><a href="#" className={styles.link}>Merge PDF</a></li>
                <li><a href="#" className={styles.link}>Split PDF</a></li>
                <li><a href="#" className={styles.link}>Compress PDF</a></li>
                <li><a href="#" className={styles.link}>Convert PDF</a></li>
              </ul>
            </div>

            <div className={styles.linkColumn}>
              <h4 className={styles.linkTitle}>Company</h4>
              <ul className={styles.linkList}>
                <li><a href="#" className={styles.link}>About Us</a></li>
                <li><a href="#" className={styles.link}>Careers</a></li>
                <li><a href="#" className={styles.link}>Blog</a></li>
                <li><a href="#" className={styles.link}>Press</a></li>
              </ul>
            </div>

            <div className={styles.linkColumn}>
              <h4 className={styles.linkTitle}>Support</h4>
              <ul className={styles.linkList}>
                <li><a href="#" className={styles.link}>Help Center</a></li>
                <li><a href="#" className={styles.link}>Contact Us</a></li>
                <li><a href="#" className={styles.link}>Privacy Policy</a></li>
                <li><a href="#" className={styles.link}>Terms of Service</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p className={styles.copyright}>
            © 2024 PDFTools. All rights reserved. Made with ❤️ for better PDF experience.
          </p>
          <div className={styles.footerMeta}>
            <a href="#" className={styles.metaLink}>Privacy</a>
            <span className={styles.separator}>•</span>
            <a href="#" className={styles.metaLink}>Terms</a>
            <span className={styles.separator}>•</span>
            <a href="#" className={styles.metaLink}>Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
