export default function Home() {
  return (
    <div style={{
      backgroundColor: '#0f172a',
      color: '#f8fafc',
      minHeight: '100vh',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      padding: '40px 20px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    }}>
      <div style={{ maxWidth: '800px', width: '100%' }}>
        
        {/* Hero Section */}
        <header style={{ textAlign: 'center', marginBottom: '50px' }}>
          <h1 style={{ fontSize: '2.8rem', marginBottom: '10px', color: '#38bdf8' }}>
            Hi, I'm a Software Developer 👋
          </h1>
          <p style={{ fontSize: '1.2rem', color: '#94a3b8', lineHeight: '1.6' }}>
            Building web applications, mobile apps, and smart software solutions with modern technologies.
          </p>
        </header>

        {/* Skills Section */}
        <section style={{ marginBottom: '50px' }}>
          <h2 style={{ fontSize: '1.8rem', borderBottom: '2px solid #334155', paddingBottom: '10px', color: '#e2e8f0' }}>
            ⚡ Tech Stack & Skills
          </h2>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '20px' }}>
            {['Next.js', 'React', 'Python', 'Flutter', 'Tailwind CSS', 'TypeScript', 'Git'].map((skill) => (
              <span key={skill} style={{
                backgroundColor: '#1e293b',
                color: '#38bdf8',
                padding: '8px 16px',
                borderRadius: '20px',
                border: '1px solid #334155',
                fontSize: '0.95rem',
                fontWeight: '500'
              }}>
                {skill}
              </span>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section style={{ marginBottom: '50px' }}>
          <h2 style={{ fontSize: '1.8rem', borderBottom: '2px solid #334155', paddingBottom: '10px', color: '#e2e8f0' }}>
            🚀 Featured Projects
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginTop: '20px' }}>
            
            {/* Project Card 1 */}
            <div style={{
              backgroundColor: '#1e293b',
              padding: '20px',
              borderRadius: '12px',
              border: '1px solid #334155'
            }}>
              <h3 style={{ color: '#38bdf8', marginTop: 0 }}>Multi-Service App</h3>
              <p style={{ color: '#94a3b8', fontSize: '0.95rem' }}>
                A feature-rich ride-hailing and delivery platform built with Flutter architecture.
              </p>
            </div>

            {/* Project Card 2 */}
            <div style={{
              backgroundColor: '#1e293b',
              padding: '20px',
              borderRadius: '12px',
              border: '1px solid #334155'
            }}>
              <h3 style={{ color: '#38bdf8', marginTop: 0 }}>Python Compiler</h3>
              <p style={{ color: '#94a3b8', fontSize: '0.95rem' }}>
                Modular compiler covering lexical analysis, syntax parsing, and code generation.
              </p>
            </div>

            {/* Project Card 3 */}
            <div style={{
              backgroundColor: '#1e293b',
              padding: '20px',
              borderRadius: '12px',
              border: '1px solid #334155'
            }}>
              <h3 style={{ color: '#38bdf8', marginTop: 0 }}>Next.js Dashboard</h3>
              <p style={{ color: '#94a3b8', fontSize: '0.95rem' }}>
                Interactive web dashboard with modern UI, server components, and dynamic routes.
              </p>
            </div>

          </div>
        </section>

        {/* Footer */}
        <footer style={{ textAlign: 'center', color: '#64748b', marginTop: '40px', fontSize: '0.9rem' }}>
          © {new Date().getFullYear()} — Built with Next.js & React
        </footer>

      </div>
    </div>
  );
}