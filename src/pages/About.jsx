import { Globe, Users, IndianRupee, Heart, ChevronRight } from 'lucide-react'
import storyImage from '../assets/images/demo.png'
import visionImage from '../assets/images/demo.png'
import ScrollReveal from '../components/ScrollReveal'

const differentiators = [
  {
    icon: <Globe size={20} color="#004ac6" />,
    bg: '#eef2ff',
    accent: '#004ac6',
    title: 'India-focused',
    desc: 'Built for the diverse linguistic and cultural tapestry of India, from rural heartlands to urban centers.',
  },
  {
    icon: <Users size={20} color="#7d4ce7" />,
    bg: '#f5f0ff',
    accent: '#7d4ce7',
    title: 'Creator-first',
    desc: 'We prioritize creator ownership and provide dedicated support systems for growth.',
  },
  {
    icon: <Heart size={20} color="#dc2626" />,
    bg: '#fef2f2',
    accent: '#dc2626',
    title: 'Genuine engagement',
    desc: 'Fostering real connections over vanity metrics. Depth over breadth.',
  },
  {
    icon: <IndianRupee size={20} color="#006c49" />,
    bg: '#f0fdf7',
    accent: '#006c49',
    title: 'Earning opportunities',
    desc: 'Multiple monetization pathways beyond ads, including community commerce and direct brand partnerships.',
  },
]

export default function About() {
  return (
    <div style={{ backgroundColor: '#faf8ff' }}>

   <ScrollReveal>
      <section style={{
        maxWidth: 960,
        margin: '0 auto',
        padding: '80px 32px 40px',
        textAlign: 'center',
      }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
          backgroundColor: '#eef2ff',
          border: '1px solid #c3c6d7',
          borderRadius: 9999,
          padding: '4px 14px',
          fontSize: 11,
          fontWeight: 700,
          color: '#004ac6',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          marginBottom: 28,
        }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#004ac6', display: 'inline-block' }}></span>
          Mission Driven
        </div>

        <h1 style={{
          fontSize: 'clamp(36px, 6vw, 64px)',
          fontWeight: 800,
          lineHeight: 1.1,
          color: '#131b2e',
          margin: '0 0 24px',
          letterSpacing: '-0.02em',
        }}>
          Built for creators.<br />
          <span style={{ color: '#004ac6' }}>Made for India.</span>
        </h1>

        <p style={{
          fontSize: 17,
          color: '#434655',
          lineHeight: 1.7,
          margin: '0 auto 40px',
          maxWidth: 520,
        }}>
          We are building a future where every Indian creator has the tools, the community, and the economic freedom to thrive in the digital age.
        </p>

        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button style={{
            backgroundColor: '#004ac6',
            color: '#fff',
            padding: '14px 28px',
            borderRadius: 8,
            border: 'none',
            fontSize: 15,
            fontWeight: 600,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
          }}>Learn our Journey <ChevronRight size={15} /></button>
       <button className="btn-outline" style={{
            backgroundColor: 'transparent',
            color: '#004ac6',
            padding: '14px 24px',
            borderRadius: 8,
            border: '1.5px solid #004ac6',
            fontSize: 15,
            fontWeight: 600,
            cursor: 'pointer',
          }}>Watch Film</button>
        </div>
      </section>
      </ScrollReveal>

<section style={{ maxWidth: 1280, margin: '0 auto', padding: '40px 32px 80px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 56,
          alignItems: 'center',
        }} className="story-grid">
          <ScrollReveal direction="right">
          <div className="img-zoom" style={{ borderRadius: 20, overflow: 'hidden', aspectRatio: '4/3' }}>
            <img src={storyImage} alt="POPLI story" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          </ScrollReveal>
          <ScrollReveal direction="left">
          <div>
            <p style={{ fontSize: 11, fontWeight: 700, color: '#004ac6', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 20 }}>Our Story</p>
            <p style={{ fontSize: 16, color: '#434655', lineHeight: 1.8, marginBottom: 16 }}>
              India's digital landscape is exploding, yet creators often find themselves navigating platforms built for different markets. POPLI was born out of a simple observation: creators in India need more than just a place to post content.
            </p>
            <p style={{ fontSize: 16, color: '#434655', lineHeight: 1.8, marginBottom: 16 }}>
              They need an ecosystem that combines <strong style={{ color: '#004ac6' }}>Context</strong>, <strong style={{ color: '#7d4ce7' }}>Community</strong>, and <strong style={{ color: '#006c49' }}>Opportunity</strong>. We envisioned a platform that understands the nuances of Indian languages, cultures, and the unique aspirations of the next billion users coming online.
            </p>
         <p style={{ fontSize: 16, color: '#434655', lineHeight: 1.8 }}>
              Since our inception, we've focused on bridging the gap between talent and visibility, ensuring that whether you're a storyteller from Jaipur or a tech reviewer from Hyderabad, your voice finds its home.
            </p>
          </div>
          </ScrollReveal>
        </div>
      </section>

 <ScrollReveal>
      <section style={{
        backgroundColor: '#004ac6',
        padding: '80px 32px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <p style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.6)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 24 }}>Our Core Mission</p>
        <blockquote style={{
          fontSize: 'clamp(24px, 4vw, 48px)',
          fontWeight: 800,
          fontStyle: 'italic',
          color: '#fff',
          margin: '0 auto',
          maxWidth: 800,
          lineHeight: 1.25,
          letterSpacing: '-0.01em',
        }}>
          "To give creators a platform to express themselves, grow their audience and unlock opportunities."
        </blockquote>
  <div style={{
          position: 'absolute',
          top: -20,
          right: 40,
          fontSize: 160,
          color: 'rgba(255,255,255,0.07)',
          lineHeight: 1,
          fontFamily: 'Georgia, serif',
          pointerEvents: 'none',
        }}>"</div>
      </section>
      </ScrollReveal>

<section style={{ padding: '80px 32px', maxWidth: 1280, margin: '0 auto', textAlign: 'center' }}>
        <ScrollReveal>
          <h2 style={{ fontSize: 28, fontWeight: 700, color: '#131b2e', margin: '0 0 12px' }}>What Makes Us Different</h2>
          <p style={{ fontSize: 15, color: '#434655', margin: '0 0 56px' }}>Redefining the relationship between platforms and people.</p>
        </ScrollReveal>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 20, maxWidth: 860, margin: '0 auto' }} className="diff-grid">
          {differentiators.map((d, i) => (
            <ScrollReveal key={d.title} delay={i * 100}>
            <div className="card-hover" style={{
              backgroundColor: '#fff',
              borderRadius: 16,
              border: '1px solid #e2e7ff',
              padding: 28,
              textAlign: 'left',
              display: 'flex',
              gap: 20,
              alignItems: 'flex-start',
              height: '100%',
            }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, backgroundColor: d.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                {d.icon}
              </div>
              <div>
                <h3 style={{ fontSize: 15, fontWeight: 700, color: d.accent, margin: '0 0 8px' }}>{d.title}</h3>
                <p style={{ fontSize: 14, color: '#434655', lineHeight: 1.6, margin: 0 }}>{d.desc}</p>
              </div>
            </div>
            </ScrollReveal>
          ))}
        </div>

        <div style={{
          marginTop: 24,
          borderRadius: 16,
          background: 'linear-gradient(90deg, #004ac6 0%, #2563eb 100%)',
          padding: '28px 32px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          maxWidth: 860,
          margin: '24px auto 0',
        }} className="community-banner">
          <div style={{ textAlign: 'left' }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: '#fff', margin: '0 0 6px' }}>Community-driven discovery</h3>
            <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.8)', margin: 0, maxWidth: 400, lineHeight: 1.6 }}>
              Our algorithms are powered by shared values and human connection, not just mindless scrolling. Discover creators who actually matter to your world.
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0, marginLeft: 24 }}>
            {[1,2,3].map(i => (
              <div key={i} style={{ width: 32, height: 32, borderRadius: '50%', backgroundColor: '#eef2ff', border: '2px solid #fff', marginLeft: i > 1 ? -8 : 0 }}></div>
            ))}
            <span style={{ fontSize: 12, fontWeight: 700, color: '#fff', marginLeft: 8 }}>+1M</span>
          </div>
        </div>
      </section>

    <section style={{ padding: '0 32px 80px', maxWidth: 1280, margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 64,
          alignItems: 'center',
        }} className="vision-grid">
          <ScrollReveal direction="right">
          <div>
            <p style={{ fontSize: 11, fontWeight: 700, color: '#004ac6', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 16 }}>Our Vision</p>
            <h2 style={{ fontSize: 32, fontWeight: 800, color: '#131b2e', margin: '0 0 20px', letterSpacing: '-0.01em', lineHeight: 1.2 }}>
              Empowering digital creators across India.
            </h2>
            <p style={{ fontSize: 16, color: '#434655', lineHeight: 1.8, marginBottom: 32 }}>
              We see a future where "Creator" is a stable, respected, and highly lucrative profession in every corner of India. Where technology serves the individual, and community serves the collective progress.
            </p>
            <div style={{ display: 'flex', gap: 40 }}>
              <div>
                <div style={{ fontSize: 32, fontWeight: 800, color: '#004ac6' }}>2025</div>
                <div style={{ fontSize: 12, color: '#737686', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Full Ecosystem</div>
              </div>
              <div>
                <div style={{ fontSize: 32, fontWeight: 800, color: '#004ac6' }}>10M+</div>
                <div style={{ fontSize: 12, color: '#737686', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Empowered Creators</div>
              </div>
            </div>
        </div>
          </ScrollReveal>
          <ScrollReveal direction="left">
          <div className="img-zoom" style={{ borderRadius: 20, overflow: 'hidden', border: '1px solid #e2e7ff' }}>
            <img src={visionImage} alt="India's creative network" style={{ width: '100%', display: 'block', objectFit: 'cover', aspectRatio: '4/3' }} />
          </div>
          </ScrollReveal>
        </div>
      </section>

   <ScrollReveal>
      <section style={{
        margin: '0 32px 80px',
        borderRadius: 20,
        background: 'linear-gradient(135deg, #283044 0%, #131b2e 100%)',
        padding: '72px 32px',
        textAlign: 'center',
      }}>
        <h2 style={{ fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 800, color: '#fff', margin: '0 0 16px', letterSpacing: '-0.02em' }}>
          Be part of what comes next.
        </h2>
        <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.7)', margin: '0 0 40px' }}>
          Join the fastest growing community of thinkers, makers, and doers in the Indian digital ecosystem.
        </p>
        <button className="btn-primary" style={{
          backgroundColor: '#004ac6',
          color: '#fff',
          padding: '16px 36px',
          borderRadius: 8,
          border: 'none',
          fontSize: 16,
          fontWeight: 700,
          cursor: 'pointer',
        }}>Get POPLI</button>
      </section>
      </ScrollReveal>

      <style>{`
        @media (max-width: 768px) {
          .story-grid { grid-template-columns: 1fr !important; }
          .diff-grid { grid-template-columns: 1fr !important; }
          .vision-grid { grid-template-columns: 1fr !important; }
          .community-banner { flex-direction: column !important; gap: 20px !important; }
        }
      `}</style>
    </div>
  )
}
