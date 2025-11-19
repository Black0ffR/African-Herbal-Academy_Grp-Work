import './InfoPage.css';

const Privacy = () => {
  return (
    <div className="info-page">
      <div className="info-hero">
        <div className="container">
          <h1>Privacy Policy</h1>
          <p>Last updated: November 19, 2025</p>
        </div>
      </div>

      <div className="container info-content">
        <section className="info-section">
          <h2>Introduction</h2>
          <p>
            At African Herbal Academy ("we," "our," or "us"), we respect your privacy and are committed to protecting your personal data. 
            This privacy policy explains how we collect, use, and safeguard your information when you visit our website and use our services.
          </p>
        </section>

        <section className="info-section">
          <h2>Information We Collect</h2>
          <h3>Personal Information</h3>
          <p>When you register for an account or enroll in courses, we collect:</p>
          <ul>
            <li>Name and email address</li>
            <li>Account credentials (encrypted password)</li>
            <li>Course enrollment and progress data</li>
            <li>Payment information (processed securely through third-party payment processors)</li>
          </ul>

          <h3>Usage Data</h3>
          <p>We automatically collect certain information when you use our platform:</p>
          <ul>
            <li>Browser type and version</li>
            <li>Device information</li>
            <li>IP address and location data</li>
            <li>Pages visited and time spent on pages</li>
            <li>Course completion and quiz results</li>
          </ul>
        </section>

        <section className="info-section">
          <h2>How We Use Your Information</h2>
          <p>We use the collected information for the following purposes:</p>
          <ul>
            <li><strong>Service Delivery:</strong> To provide access to courses, track your progress, and deliver certificates</li>
            <li><strong>Account Management:</strong> To create and manage your account, process payments, and handle subscriptions</li>
            <li><strong>Communication:</strong> To send course updates, newsletters, and important notices (you can opt out anytime)</li>
            <li><strong>Improvement:</strong> To analyze usage patterns and improve our platform and courses</li>
            <li><strong>Security:</strong> To detect and prevent fraud, abuse, and security incidents</li>
          </ul>
        </section>

        <section className="info-section">
          <h2>Data Storage and Security</h2>
          <p>
            Your data is stored securely using industry-standard encryption and security measures. For this demonstration version, 
            data is stored locally in your browser's localStorage. In a production environment, we would use secure cloud servers 
            with encrypted databases and regular security audits.
          </p>
          <p>
            We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, 
            alteration, disclosure, or destruction.
          </p>
        </section>

        <section className="info-section">
          <h2>Data Sharing and Disclosure</h2>
          <p>We do not sell your personal information. We may share your data only in the following circumstances:</p>
          <ul>
            <li><strong>Service Providers:</strong> With trusted third-party vendors who help us operate our platform (payment processors, hosting services)</li>
            <li><strong>Legal Requirements:</strong> When required by law or to protect our rights and safety</li>
            <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
          </ul>
        </section>

        <section className="info-section">
          <h2>Your Rights</h2>
          <p>You have the following rights regarding your personal data:</p>
          <ul>
            <li><strong>Access:</strong> Request a copy of the personal data we hold about you</li>
            <li><strong>Correction:</strong> Request correction of inaccurate or incomplete data</li>
            <li><strong>Deletion:</strong> Request deletion of your personal data (subject to legal obligations)</li>
            <li><strong>Objection:</strong> Object to processing of your data for certain purposes</li>
            <li><strong>Portability:</strong> Request transfer of your data to another service</li>
            <li><strong>Withdrawal:</strong> Withdraw consent for data processing at any time</li>
          </ul>
          <p>To exercise these rights, please contact us at indepthclues@gmail.com</p>
        </section>

        <section className="info-section">
          <h2>Cookies and Tracking</h2>
          <p>
            We use cookies and similar tracking technologies to enhance your experience on our platform. Cookies help us remember your 
            preferences, understand how you use our site, and provide personalized content. You can control cookie settings through your 
            browser preferences.
          </p>
        </section>

        <section className="info-section">
          <h2>Third-Party Links</h2>
          <p>
            Our platform may contain links to external websites. We are not responsible for the privacy practices of these third-party 
            sites. We encourage you to review their privacy policies before providing any personal information.
          </p>
        </section>

        <section className="info-section">
          <h2>Children's Privacy</h2>
          <p>
            Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from 
            children. If we become aware that we have collected data from a child, we will take steps to delete it immediately.
          </p>
        </section>

        <section className="info-section">
          <h2>Changes to This Policy</h2>
          <p>
            We may update this privacy policy from time to time to reflect changes in our practices or legal requirements. We will notify 
            you of any significant changes by posting the new policy on this page and updating the "Last updated" date.
          </p>
        </section>

        <section className="info-section">
          <h2>Contact Us</h2>
          <p>
            If you have any questions, concerns, or requests regarding this privacy policy or our data practices, please contact us:
          </p>
          <div className="contact-info">
            <p><strong>Email:</strong> indepthclues@gmail.com</p>
            <p><strong>Address:</strong> African Herbal Academy, IMO State, Nigeria</p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Privacy;
