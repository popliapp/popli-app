import ScrollReveal from '../components/ScrollReveal'

export default function Terms() {
  return (
    <div style={{ backgroundColor: '#fff', minHeight: '60vh' }}>
      <main style={{ maxWidth: 800, margin: '0 auto', padding: '64px 32px' }}>
        <ScrollReveal>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <h1 style={{
            fontSize: 'clamp(28px, 4vw, 40px)',
            fontWeight: 800,
            color: '#0F172A',
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
            margin: '0 0 12px',
          }}>Terms and Conditions</h1>
          <p style={{ fontSize: 14, color: '#737686', fontStyle: 'italic', margin: '0 0 24px' }}>
                  Last Updated: July 25, 2026
          </p>
          <div style={{
            borderTop: '1px solid #e2e8f0',
            borderBottom: '1px solid #e2e8f0',
            padding: '16px',
            fontSize: 12,
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.03em',
            color: '#0F172A',
            textAlign: 'center',
          }}>
            This document is an electronic record in terms of Information Technology Act, 2000 and rules thereunder as applicable.
          </div>
 </div>
        </ScrollReveal>

        <article className="legal-content">
          <h2 className="section-alpha">A. General Terms</h2>

          <section id="introduction">
            <h2>I. Introduction</h2>
            <p>Welcome to POPLI. These Terms and Conditions ("Terms") govern your access to and use of POPLI's website, mobile applications, and services. By accessing or using our platform, you agree to be bound by these Terms and our Privacy Policy. If you do not agree to these Terms, please do not use our services.</p>
            <p>POPLI is a digital platform designed for India, connecting creators, financial enthusiasts, and viewers. Our goal is to provide a secure environment for content discovery and professional growth.</p>
          </section>

          <section id="eligibility">
            <h2>II. Eligibility</h2>
            <p>To use POPLI, you must be at least 18 years of age or the age of majority in your jurisdiction. By creating an account, you represent and warrant that:</p>
            <ul>
              <li>You can form a binding contract with POPLI.</li>
              <li>You are not a person barred from receiving services under the laws of India or other applicable jurisdictions.</li>
              <li>You will comply with these Terms and all applicable local, state, national, and international laws, rules, and regulations.</li>
            </ul>
          </section>

          <section id="user-content">
            <h2>III. User Content</h2>
            <p>You are solely responsible for the content you post, upload, or otherwise make available on POPLI. While you retain ownership of your content, you grant POPLI a non-exclusive, royalty-free, transferable, sub-licensable, worldwide license to use, store, display, reproduce, and distribute your content for the purposes of operating and developing the platform.</p>
            <p>You represent that you own or have the necessary licenses and permissions to use and authorize POPLI to use all intellectual property rights in and to any User Content.</p>
          </section>

          <section id="creator-programme">
            <h2>IV. Creator Programme</h2>
            <p>The POPLI Creator Programme is designed for users who wish to monetize their influence and content. Admission to the programme is subject to internal review and adherence to our Community Guidelines.</p>
            <p>Creators must maintain high standards of authenticity. Misleading financial advice, fraudulent activities, or the promotion of prohibited financial instruments will result in immediate termination from the programme.</p>
          </section>

          <section id="earnings">
            <h2>V. Earnings and Payments</h2>
            <p>Earnings generated through the platform are subject to a platform fee as specified in your Creator Agreement. All payments will be processed in Indian Rupees (INR) unless otherwise agreed.</p>
            <ul>
              <li>Payment cycles occur on a monthly basis.</li>
              <li>TDS (Tax Deducted at Source) will be applicable as per the Income Tax Act of India.</li>
              <li>Users must provide valid KYC documentation to receive payouts.</li>
            </ul>
          </section>

          <section id="prohibited">
            <h2>VI. Prohibited Activities</h2>
            <p>You agree not to engage in any of the following prohibited activities:</p>
            <ul>
              <li>Copying, distributing, or disclosing any part of the Service in any medium.</li>
              <li>Using any automated system, including robots, spiders, or offline readers, to access the Service.</li>
              <li>Transmitting spam, chain letters, or other unsolicited email.</li>
              <li>Attempting to interfere with, compromise the system integrity or security, or decipher any transmissions to or from the servers running the Service.</li>
              <li>Impersonating another person or otherwise misrepresenting your affiliation with a person or entity.</li>
            </ul>
          </section>

          <section id="intellectual-property">
            <h2>VII. Intellectual Property</h2>
            <p>The Service and its original content (excluding User Content), features, and functionality are and will remain the exclusive property of POPLI and its licensors. Our trademarks and trade dress may not be used in connection with any product or service without the prior written consent of POPLI.</p>
          </section>

          <section id="disclaimers">
            <h2>VIII. Disclaimers</h2>
            <p>Your use of the Service is at your sole risk. The Service is provided on an "AS IS" and "AS AVAILABLE" basis. POPLI does not warrant that the Service will function uninterrupted, secure or available at any particular time or location.</p>
            <p>Financial information provided by creators on the platform is for informational purposes only and should not be construed as professional financial advice. POPLI is not responsible for any financial losses incurred based on content found on the platform.</p>
          </section>
        </article>
      </main>
    </div>
  )
}
