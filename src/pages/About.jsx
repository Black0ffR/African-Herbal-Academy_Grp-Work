import './InfoPage.css';

const About = () => {
  return (
    <div className="info-page">
      <div className="info-hero">
        <div className="container">
          <h1>About African Herbal Academy</h1>
          <p>Preserving ancient wisdom for modern wellness</p>
        </div>
      </div>

      <div className="container info-content">
        <section className="info-section">
          <h2>Our Mission</h2>
          <p>
            At African Herbal Academy, we are dedicated to preserving and sharing the rich heritage of traditional African herbal medicine. 
            Our mission is to bridge the gap between ancient healing practices and modern wellness, making this invaluable knowledge accessible 
            to everyone seeking natural, holistic approaches to health.
          </p>
        </section>

        <section className="info-section">
          <h2>Our Story</h2>
          <p>
            Founded by a collective of traditional healers, herbalists, and medical professionals, African Herbal Academy emerged from a deep 
            concern that centuries of indigenous healing knowledge were at risk of being lost. We recognized the need for a platform that could 
            systematically document, teach, and promote these time-tested remedies and practices.
          </p>
          <p>
            Our founders spent years traveling across Africa, learning from traditional healers, documenting rare medicinal plants, and 
            understanding the cultural context of herbal healing. Today, we bring this knowledge to you through carefully crafted online courses 
            that combine traditional wisdom with modern scientific understanding.
          </p>
        </section>

        <section className="info-section">
          <h2>What We Offer</h2>
          <div className="features-list">
            <div className="feature-item">
              <h3>Expert-Led Courses</h3>
              <p>Learn from experienced herbalists, traditional healers, and medical professionals who have dedicated their lives to herbal medicine.</p>
            </div>
            <div className="feature-item">
              <h3>Comprehensive Curriculum</h3>
              <p>From foundational knowledge to advanced formulation techniques, our courses cover every aspect of African herbal medicine.</p>
            </div>
            <div className="feature-item">
              <h3>Cultural Context</h3>
              <p>Understand not just the "how" but the "why" behind traditional healing practices, including their spiritual and cultural significance.</p>
            </div>
            <div className="feature-item">
              <h3>Practical Application</h3>
              <p>Learn how to identify, harvest, prepare, and use medicinal herbs safely and effectively in your daily life.</p>
            </div>
          </div>
        </section>

        <section className="info-section">
          <h2>Our Commitment</h2>
          <p>
            We are committed to ethical practices in herbal education. This includes:
          </p>
          <ul>
            <li>Promoting sustainable harvesting and conservation of medicinal plants</li>
            <li>Respecting the intellectual property rights of indigenous communities</li>
            <li>Ensuring safety guidelines and contraindications are clearly communicated</li>
            <li>Supporting the integration of traditional and modern medical approaches</li>
            <li>Providing accessible education to communities worldwide</li>
          </ul>
        </section>

        <section className="info-section">
          <h2>Join Our Community</h2>
          <p>
            When you enroll in African Herbal Academy, you become part of a global community of learners passionate about natural healing. 
            Together, we are preserving ancient wisdom and creating a healthier future for generations to come.
          </p>
        </section>
      </div>
    </div>
  );
};

export default About;
