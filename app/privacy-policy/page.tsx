import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How GM Dalui & Sons Pvt. Ltd. collects, uses and protects your information.',
  alternates: { canonical: '/privacy-policy' },
};

export default function Page() {
  return (
    <article className="container" style={{ padding: '60px 20px', maxWidth: 860, lineHeight: 1.7 }}>
      <h1>Privacy Policy</h1>
      <p>Last updated: 28 November 2026</p>

      <p>
        GM Dalui &amp; Sons Pvt. Ltd. (&quot;we&quot;, &quot;us&quot;) operates this website. This policy explains what
        information we collect, how we use it and the choices you have.
      </p>

      <h2>Information we collect</h2>
      <ul>
        <li><strong>Account details</strong> — name, email address and password (stored only as a secure hash) when you register.</li>
        <li><strong>Enquiries and requests</strong> — name, company, phone, email and the details you submit in quote, purchase, AMC, complaint or contact forms.</li>
        <li><strong>Payments</strong> — processed by Razorpay. We receive the payment status and reference; we never see or store your card or bank details.</li>
        <li><strong>Technical data</strong> — a session cookie that keeps you signed in, and standard server logs (IP address, browser, pages visited).</li>
      </ul>

      <h2>Google user data</h2>
      <p>
        Where this website uses Google APIs (for example Google Sheets to show our engineering data), it accesses only
        our own company data, used solely to provide the features you see on this website. Our use and transfer of
        information received from Google APIs adheres to the{' '}
        <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener noreferrer">
          Google API Services User Data Policy
        </a>
        , including the Limited Use requirements. We do not sell Google user data, use it for advertising, or share it
        with third parties except as required to provide the service or by law.
      </p>

      <h2>How we use information</h2>
      <ul>
        <li>To respond to enquiries, prepare quotations and deliver products and services.</li>
        <li>To manage your account and process payments.</li>
        <li>To keep the website secure and working properly.</li>
      </ul>
      <p>We do not sell or rent your personal information.</p>

      <h2>Sharing</h2>
      <p>
        We share information only with service providers who help us run the website and process payments (such as our
        hosting provider and Razorpay), under confidentiality obligations, or when required by law.
      </p>

      <h2>Retention and security</h2>
      <p>
        We keep information only as long as needed for the purposes above or as required by law, and protect it with
        reasonable technical and organisational measures.
      </p>

      <h2>Your rights</h2>
      <p>
        You may ask to access, correct or delete your personal information by emailing{' '}
        <a href="mailto:info@gmdalui.co.in">info@gmdalui.co.in</a>.
      </p>

      <h2>Changes</h2>
      <p>We may update this policy; the date above shows the latest revision.</p>

      <h2>Contact</h2>
      <p>
        GM Dalui &amp; Sons Pvt. Ltd., Adventz Infinity@5, BN Block, 19th Floor - North Wing, Salt Lake, Sector-5,
        Kolkata, West Bengal 700091, India. Email: <a href="mailto:info@gmdalui.co.in">info@gmdalui.co.in</a>, Phone:{' '}
        <a href="tel:+919147176248">+91 9147176248</a>.
      </p>
    </article>
  );
}
