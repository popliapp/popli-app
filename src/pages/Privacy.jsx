import ScrollReveal from '../components/ScrollReveal'

export default function Privacy() {
  return (
    <div style={{ backgroundColor: '#faf8ff', minHeight: '60vh' }}>
      <main style={{ maxWidth: 800, margin: '0 auto', padding: '64px 32px' }}>
        <ScrollReveal>
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <h1 style={{
            fontSize: 'clamp(26px, 4vw, 36px)',
            fontWeight: 800,
            color: '#0F172A',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            margin: '0 0 12px',
          }}>Privacy Policy</h1>
          <p style={{ fontSize: 14, color: '#737686', margin: '0 0 24px' }}>
            Last Updated: July 25, 2026
          </p>
       <div style={{ borderTop: '1px solid #c3c6d7' }}></div>
        </div>
        </ScrollReveal>

        <article className="legal-content">
          <p style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', color: '#0F172A', marginBottom: 32, lineHeight: 1.7 }}>
            This document is an electronic record in terms of Information Technology Act, 2000 and rules thereunder as applicable and the provisions pertaining to electronic records in various statutes as amended by the Information Technology Act, 2000.
          </p>

          <section id="intro">
            <h2>I. Introduction</h2>
            <p>Welcome to POPLI. We value your trust and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your data when you visit our platform or use our services. By using POPLI, you consent to the practices described in this policy.</p>
          </section>

          <section id="information-we-collect">
            <h2>II. Information We Collect</h2>
            <p>We collect information that you provide directly to us, including but not limited to:</p>
            <ul>
              <li><strong>Personal Identifiers:</strong> Name, email address, phone number, and postal address.</li>
              <li><strong>Financial Information:</strong> Payment details, transaction history, and billing records processed through secure gateways.</li>
              <li><strong>Account Credentials:</strong> Usernames and encrypted passwords for authentication.</li>
              <li><strong>Profile Data:</strong> User-generated content, interests, and preferences shared on the platform.</li>
            </ul>
          </section>

          <section id="how-we-use-information">
            <h2>III. How We Use Information</h2>
            <p>We use the collected information for various purposes to provide and improve our services, including:</p>
            <ul className="list-none" style={{ listStyle: 'none', paddingLeft: 0 }}>
              <li style={{ marginBottom: 16 }}>
                <span style={{ fontWeight: 700, display: 'block', marginBottom: 4 }}>A. Service Operations</span>
                To manage accounts, process transactions, and provide customer support.
              </li>
              <li style={{ marginBottom: 16 }}>
                <span style={{ fontWeight: 700, display: 'block', marginBottom: 4 }}>B. Analytics</span>
                To monitor usage patterns and improve the user experience of our interface.
              </li>
              <li style={{ marginBottom: 16 }}>
                <span style={{ fontWeight: 700, display: 'block', marginBottom: 4 }}>C. Communications</span>
                To send you product updates, security alerts, and support messages.
              </li>
            </ul>
          </section>

          <section id="data-sharing">
            <h2>IV. Data Sharing</h2>
            <p>We do not sell your personal data. We may share information with:</p>
            <ul>
              <li><strong>Service Providers:</strong> Third-party vendors who assist in hosting, payment processing, and analytics.</li>
              <li><strong>Legal Obligations:</strong> When required by Indian law or to protect the rights and safety of POPLI and its users.</li>
              <li><strong>Business Transfers:</strong> In connection with a merger, sale of company assets, or acquisition.</li>
            </ul>
          </section>

          <section id="user-rights">
            <h2>V. User Rights</h2>
            <p>Under applicable data protection laws, you have the following rights:</p>
            <ul className="list-none" style={{ listStyle: 'none', paddingLeft: 0 }}>
              <li style={{ marginBottom: 16 }}>
                <span style={{ fontWeight: 700, display: 'block', marginBottom: 4 }}>1. Right to Access</span>
                Request a copy of the personal data we hold about you.
              </li>
              <li style={{ marginBottom: 16 }}>
                <span style={{ fontWeight: 700, display: 'block', marginBottom: 4 }}>2. Right to Rectification</span>
                Ask us to correct inaccurate or incomplete information.
              </li>
              <li style={{ marginBottom: 16 }}>
                <span style={{ fontWeight: 700, display: 'block', marginBottom: 4 }}>3. Right to Erasure</span>
                Request deletion of your data under certain circumstances.
              </li>
            </ul>
          </section>

          <section id="security">
            <h2>VI. Security</h2>
            <p>We implement robust administrative, technical, and physical security measures to protect your personal information. These include SSL encryption for all data transmissions, multi-factor authentication for sensitive actions, and regular security audits of our cloud infrastructure. However, please be aware that no electronic transmission over the internet can be guaranteed 100% secure.</p>
          </section>

          <section id="childrens-privacy">
            <h2>VII. Children's Privacy</h2>
            <p>Our services are not intended for children under the age of 18. We do not knowingly collect personal information from minors. If you become aware that a child has provided us with personal data, please contact us immediately so that we can take steps to remove such information.</p>
          </section>

          <section id="changes">
            <h2>VIII. Changes to This Policy</h2>
            <p>We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date. Your continued use of the platform after any changes constitutes your acceptance of the new Privacy Policy.</p>
          </section>

          <section id="contact">
            <h2>IX. Contact Us</h2>
            <p>If you have any questions about this Privacy Policy, please contact us at support@popli.co.in. We will respond to all reasonable requests within a reasonable timeframe.</p>
          </section>
        </article>
      </main>
    </div>
  )
}
