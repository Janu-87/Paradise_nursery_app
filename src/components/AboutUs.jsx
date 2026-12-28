import { Leaf, HeartHandshake, Sprout, Award } from 'lucide-react';

const values = [
  {
    icon: Leaf,
    title: 'Healthy by Nature',
    text: 'Every plant is greenhouse-grown with organic methods and inspected by hand before it ships.',
  },
  {
    icon: HeartHandshake,
    title: 'Lifetime Guidance',
    text: 'Free care advice for as long as you own your plant. When it thrives, we did our job.',
  },
  {
    icon: Sprout,
    title: 'Sustainable Growing',
    text: 'Peat-free soil, recyclable pots, and local delivery routes that keep our footprint small.',
  },
  {
    icon: Award,
    title: 'Arrival Guarantee',
    text: 'If your plant arrives damaged or stressed, we replace it, no questions asked.',
  },
];

export default function AboutUs() {
  return (
    <section className="about-page">
      <header className="about-hero">
        <h1>About Paradise Nursery</h1>
        <p>
          A family-run greenhouse helping people grow happier, healthier homes, one plant at a
          time.
        </p>
      </header>

      <div className="about-section">
        <h2>Who We Are</h2>
        <p>
          Paradise Nursery began as a small backyard greenhouse in 2009 with a handful of pothos
          cuttings and a big dream. Today we grow and curate dozens of houseplant varieties, from
          easy-going snake plants to sculptural fiddle leaf figs, and deliver them to homes across
          the country.
        </p>
        <p>
          We believe plants are more than decoration. They clean the air we breathe, calm the
          minds we overwork, and connect our indoor lives to the natural world.
        </p>
      </div>

      <div className="about-section">
        <h2>Our Mission &amp; Vision</h2>
        <p>
          <strong>Our mission</strong> is to make plant care simple, joyful, and accessible for
          everyone, whether you are bringing home your very first succulent or building an indoor
          jungle.
        </p>
        <p>
          <strong>Our vision</strong> is a greener everyday life: millions of homes with thriving
          plants, grown responsibly and enjoyed for years.
        </p>
      </div>

      <div className="about-section">
        <h2>Our Commitment to Plants &amp; Nature</h2>
        <p>
          We grow sustainably, use peat-free soil, ship in recyclable packaging, and partner with
          local growers to cut transport emissions. For every ten orders we receive, we donate one
          plant to classrooms and community gardens.
        </p>
      </div>

      <div className="about-values">
        {values.map(({ icon: Icon, title, text }) => (
          <article key={title} className="about-value-card">
            <Icon size={28} strokeWidth={1.8} />
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>

      <div className="about-section about-cta">
        <h2>Why Choose Paradise Nursery?</h2>
        <p>
          Because we treat every plant like it is going to our own home. Healthy specimens, honest
          prices, expert guidance, and a guarantee that backs it all up. Join thousands of happy
          plant parents who started their green journey with us.
        </p>
      </div>
    </section>
  );
}
