import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms governing use of the GM Dalui & Sons Pvt. Ltd. website.',
  alternates: { canonical: '/tos' },
};

export default function Page() {
  return (
    <article className="container" style={{ padding: '60px 20px', maxWidth: 860, lineHeight: 1.7 }}>
      <h1>Terms of Service</h1>
      <p>Last updated: 28 November 2026</p>

      <p>
        These terms govern your use of the website operated by GM Dalui &amp; Sons Pvt. Ltd. (&quot;we&quot;,
        &quot;us&quot;). By using the website you agree to them.
      </p>

      <h2>Use of the website</h2>
      <p>
        You agree to use the website lawfully, to provide accurate information in forms and accounts, and not to
        interfere with its security or operation. You are responsible for keeping your account password confidential.
      </p>

      <h2>Products, quotations and orders</h2>
      <p>
        Product information, specifications and manuals are provided for general guidance and may change without
        notice. Quotations are subject to confirmation, and orders are governed by the terms stated in the quotation or
        purchase order.
      </p>

      <h2>Payments</h2>
      <p>
        Online payments are processed by Razorpay and are subject to its terms. Refunds and cancellations are handled as
        agreed in the relevant quotation or order.
      </p>

      <h2>Intellectual property</h2>
      <p>
        All content on this website, including text, images, logos and manuals, belongs to GM Dalui &amp; Sons Pvt. Ltd.
        and may not be copied or reused without our written permission.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        The website is provided &quot;as is&quot;. To the extent permitted by law, we are not liable for indirect or
        consequential loss arising from its use.
      </p>

      <h2>Privacy</h2>
      <p>
        Your use of the website is also governed by our <a href="/privacy-policy">Privacy Policy</a>.
      </p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of India, with courts in Kolkata, West Bengal having jurisdiction.</p>

      <h2>Changes</h2>
      <p>We may update these terms; the date above shows the latest revision.</p>

      <h2>Contact</h2>
      <p>
        Questions: <a href="mailto:info@gmdalui.co.in">info@gmdalui.co.in</a> or{' '}
        <a href="tel:+919147176248">+91 9147176248</a>.
      </p>
    </article>
  );
}
