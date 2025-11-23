import styles from '@/styles/Tools.module.css'

const tools = [
  {
    id: 1,
    title: 'Merge PDF',
    description: 'Combine multiple PDFs into one document',
    icon: 'M4 4h6v6H4V4zm8 0h6v6h-6V4zM4 12h6v6H4v-6zm8 0h6v6h-6v-6z',
    gradient: 'var(--gradient-1)',
    color: '#667eea'
  },
  {
    id: 2,
    title: 'Split PDF',
    description: 'Extract pages from your PDF',
    icon: 'M4 4h14v14H4V4zm2 2v10h10V6H6z M11 8v6 M8 11h6',
    gradient: 'var(--gradient-2)',
    color: '#f093fb'
  },
  {
    id: 3,
    title: 'Compress PDF',
    description: 'Reduce file size without losing quality',
    icon: 'M4 8l8-4 8 4v8l-8 4-8-4V8z M12 8v8 M4 8l8 4 M20 8l-8 4',
    gradient: 'var(--gradient-3)',
    color: '#4facfe'
  },
  {
    id: 4,
    title: 'PDF to Word',
    description: 'Convert PDF to editable Word document',
    icon: 'M4 4h8l6 6v8H4V4z M12 4v6h6',
    gradient: 'var(--gradient-4)',
    color: '#43e97b'
  },
  {
    id: 5,
    title: 'PDF to Excel',
    description: 'Extract tables to Excel spreadsheet',
    icon: 'M4 4h14v14H4V4z M4 9h14 M4 14h14 M9 4v14',
    gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    color: '#fa709a'
  },
  {
    id: 6,
    title: 'Edit PDF',
    description: 'Add text, images, and shapes',
    icon: 'M12 3l9 9-9 9-9-9 9-9z M12 8v8 M8 12h8',
    gradient: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
    color: '#30cfd0'
  },
  {
    id: 7,
    title: 'Sign PDF',
    description: 'Electronically sign your documents',
    icon: 'M4 18l4-4 4 4 4-4 4 4 M4 6h16 M4 12h16',
    gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
    color: '#a8edea'
  },
  {
    id: 8,
    title: 'Protect PDF',
    description: 'Add password and encryption',
    icon: 'M12 2C8 2 4 6 4 10v8h16v-8c0-4-4-8-8-8z M12 14v2 M12 10v2',
    gradient: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
    color: '#ff9a9e'
  },
  {
    id: 9,
    title: 'Rotate PDF',
    description: 'Change page orientation easily',
    icon: 'M12 4v16 M4 12h16 M8 8l4-4 4 4 M8 16l4 4 4-4',
    gradient: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
    color: '#fcb69f'
  },
  {
    id: 10,
    title: 'Unlock PDF',
    description: 'Remove password protection',
    icon: 'M12 2v8 M6 10v8h12v-8 M9 10V6c0-1.7 1.3-3 3-3s3 1.3 3 3v4',
    gradient: 'linear-gradient(135deg, #ff6e7f 0%, #bfe9ff 100%)',
    color: '#ff6e7f'
  },
  {
    id: 11,
    title: 'Organize PDF',
    description: 'Reorder, add, or remove pages',
    icon: 'M4 6h16 M4 12h16 M4 18h16 M8 4v16 M16 4v16',
    gradient: 'linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)',
    color: '#e0c3fc'
  },
  {
    id: 12,
    title: 'PDF to JPG',
    description: 'Convert PDF pages to images',
    icon: 'M4 4h14v14H4V4z M8 8h8v8H8V8z M10 10h4v4h-4v-4z',
    gradient: 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)',
    color: '#f6d365'
  }
]

export default function Tools() {
  return (
    <section className={styles.tools} id="tools">
      <div className={`container ${styles.toolsContainer}`}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>
            Powerful <span className={styles.gradientText}>PDF Tools</span>
          </h2>
          <p className={styles.sectionDescription}>
            Everything you need to work with PDFs. Select a tool below to get started.
          </p>
        </div>

        <div className={styles.toolsGrid}>
          {tools.map((tool, index) => (
            <div
              key={tool.id}
              className={styles.toolCard}
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className={styles.toolIcon} style={{ background: tool.gradient }}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d={tool.icon} stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3 className={styles.toolTitle}>{tool.title}</h3>
              <p className={styles.toolDescription}>{tool.description}</p>
              <div className={styles.toolHover} style={{ background: tool.gradient }}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
