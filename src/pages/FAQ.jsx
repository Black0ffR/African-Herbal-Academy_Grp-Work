import { useState } from 'react';
import './InfoPage.css';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "What is African Herbal Academy?",
      answer: "African Herbal Academy is an online educational platform dedicated to teaching traditional African herbal medicine. We offer comprehensive courses covering various aspects of herbal healing, from basic plant identification to advanced formulation techniques."
    },
    {
      question: "Do I need any prior knowledge to start?",
      answer: "No prior knowledge is required! Our courses are designed for learners at all levels. We offer beginner-friendly courses that start with fundamentals, as well as advanced courses for those with existing knowledge."
    },
    {
      question: "Are the courses accredited?",
      answer: "Our courses provide valuable traditional knowledge and practical skills. While we don't offer medical degrees, our curriculum is developed by experienced herbalists and traditional healers. We recommend checking your local regulations regarding herbal practice."
    },
    {
      question: "What's the difference between Free and Pro membership?",
      answer: "Free members have access to foundational courses covering basic herbal medicine principles. Pro members get unlimited access to all courses, including specialized topics like rare herbs, advanced formulations, spiritual healing practices, and business development for herbalists."
    },
    {
      question: "How long do I have access to the courses?",
      answer: "Once you enroll in a course, you have lifetime access to the material. Learn at your own pace and revisit lessons whenever you need a refresher."
    },
    {
      question: "Can I practice herbal medicine professionally after completing the courses?",
      answer: "Our courses provide education and knowledge. Professional practice requirements vary by location. We recommend checking your local regulations and considering additional certification if you plan to practice professionally."
    },
    {
      question: "Are the herbal remedies safe?",
      answer: "All courses include comprehensive safety information, contraindications, and proper dosage guidelines. However, herbal medicine should be practiced responsibly. Always consult with healthcare professionals, especially if you have existing health conditions or take medications."
    },
    {
      question: "Where can I source the herbs mentioned in the courses?",
      answer: "We provide guidance on sustainable sourcing, cultivation, and ethical purchasing of medicinal herbs. Many herbs can be grown in home gardens, while others may be available through reputable herbal suppliers."
    },
    {
      question: "Do you offer certificates upon course completion?",
      answer: "Yes! Upon completing a course, you'll receive a certificate of completion that acknowledges your dedication to learning traditional African herbal medicine."
    },
    {
      question: "How do I upgrade to Pro membership?",
      answer: "Simply log in to your dashboard and click the 'Upgrade to Pro' button. You'll be guided through a secure checkout process. Pro membership is billed annually."
    },
    {
      question: "Can I cancel my Pro membership?",
      answer: "Yes, you can cancel your Pro membership at any time. You'll continue to have Pro access until the end of your billing period. Any courses you enrolled in will remain accessible."
    },
    {
      question: "Do you offer refunds?",
      answer: "We offer a 30-day money-back guarantee for Pro membership. If you're not satisfied with your purchase, contact our support team within 30 days for a full refund."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="info-page">
      <div className="info-hero">
        <div className="container">
          <h1>Frequently Asked Questions</h1>
          <p>Find answers to common questions about our platform and courses</p>
        </div>
      </div>

      <div className="container info-content">
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div key={index} className={`faq-item ${openIndex === index ? 'active' : ''}`}>
              <button className="faq-question" onClick={() => toggleFAQ(index)}>
                <span>{faq.question}</span>
                <svg 
                  width="20" 
                  height="20" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2"
                  className="faq-icon"
                >
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </button>
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>

        <section className="info-section" style={{ marginTop: '3rem' }}>
          <h2>Still Have Questions?</h2>
          <p>
            If you couldn't find the answer you're looking for, please don't hesitate to reach out to our support team. 
            We're here to help you on your herbal medicine journey.
          </p>
          <a href="/contact" className="btn btn-primary" style={{ marginTop: '1rem', display: 'inline-block' }}>
            Contact Us
          </a>
        </section>
      </div>
    </div>
  );
};

export default FAQ;
