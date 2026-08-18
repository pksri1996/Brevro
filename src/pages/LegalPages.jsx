import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import EnquiryModal from '../components/EnquiryModal'

function LegalLayout({ title, updated, children }) {
  const [modalOpen, setModalOpen] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [title])

  return (
    <>
      <Navbar onGetInTouch={() => setModalOpen(true)} />
      <main className="legal-page">
        <section className="legal-hero">
          <div className="legal-hero__inner">
            <p className="section-label">Legal</p>
            <h1>{title}</h1>
            {updated ? <p className="legal-updated">Last updated: {updated}</p> : null}
          </div>
        </section>
        <section className="section section--cream">
          <div className="container legal-content">{children}</div>
        </section>
      </main>
      <Footer onGetInTouch={() => setModalOpen(true)} />
      <EnquiryModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  )
}

export function PrivacyPolicyPage() {
  return (
    <LegalLayout title="Privacy Policy" updated="17 August 2026">
      <p>
        BREVRO (“we”, “us”, or “our”) respects your privacy. This Privacy Policy
        explains how we collect, use, and protect information when you use our
        website or submit enquiries for bulk coffee supply and private labelling.
      </p>

      <h2>1. Information We Collect</h2>
      <p>We may collect information you provide directly, including:</p>
      <ul>
        <li>Name, business name, email address, and phone number</li>
        <li>Enquiry details such as product interest, packaging, and quantity</li>
        <li>Messages and communications you send through our forms</li>
      </ul>

      <h2>2. How We Use Your Information</h2>
      <p>We use your information to:</p>
      <ul>
        <li>Respond to enquiries and provide quotes</li>
        <li>Coordinate sampling, orders, and private labelling programmes</li>
        <li>Improve our website and customer experience</li>
        <li>Comply with applicable legal or business requirements</li>
      </ul>

      <h2>3. Sharing of Information</h2>
      <p>
        We do not sell your personal information. We may share information with
        trusted service providers (such as hosting or database services) only as
        needed to operate our business, or when required by law.
      </p>

      <h2>4. Data Storage &amp; Security</h2>
      <p>
        Enquiry data may be stored using third-party platforms such as Firebase.
        We take reasonable steps to protect information, but no method of
        transmission or storage is completely secure.
      </p>

      <h2>5. Your Choices</h2>
      <p>
        You may request access, correction, or deletion of your enquiry-related
        information by contacting us through the{' '}
        <Link to="/contact">Contact Us</Link> page.
      </p>

      <h2>6. Updates</h2>
      <p>
        We may update this Privacy Policy from time to time. The “Last updated”
        date at the top of this page will reflect the latest revision.
      </p>
    </LegalLayout>
  )
}

export function TermsPage() {
  return (
    <LegalLayout title="Terms & Conditions" updated="17 August 2026">
      <p>
        These Terms &amp; Conditions govern your use of the BREVRO website and
        related B2B enquiry services. By using this website, you agree to these
        terms.
      </p>

      <h2>1. About BREVRO</h2>
      <p>
        BREVRO supplies coffee products and private labelling solutions for
        business customers. Website content is for general information and
        enquiry purposes and does not constitute a binding offer unless confirmed
        in writing.
      </p>

      <h2>2. Enquiries &amp; Quotations</h2>
      <ul>
        <li>Submitting a form is an enquiry, not an order confirmation.</li>
        <li>Prices, MOQs, lead times, and availability are confirmed separately.</li>
        <li>Specifications may vary by grade, roast, packing, and batch.</li>
      </ul>

      <h2>3. Orders &amp; Supply</h2>
      <p>
        Commercial terms for supply — including pricing, packing, delivery, and
        payment — will be set out in quotations, purchase orders, or written
        agreements between BREVRO and the buyer.
      </p>

      <h2>4. Intellectual Property</h2>
      <p>
        All website content, branding, logos, and designs are owned by BREVRO or
        its licensors. You may not copy or reuse them without prior written
        permission.
      </p>

      <h2>5. Acceptable Use</h2>
      <p>You agree not to misuse the website, including by:</p>
      <ul>
        <li>Submitting false or misleading enquiry information</li>
        <li>Attempting unauthorized access to systems or data</li>
        <li>Using the site for unlawful or harmful purposes</li>
      </ul>

      <h2>6. Limitation of Liability</h2>
      <p>
        To the fullest extent permitted by law, BREVRO is not liable for indirect
        or consequential losses arising from website use or reliance on general
        product information. Final product and commercial commitments are governed
        by confirmed order documents.
      </p>

      <h2>7. Governing Law</h2>
      <p>
        These terms are governed by the laws of India. Disputes shall be subject
        to the jurisdiction of competent courts in India, unless otherwise agreed
        in writing.
      </p>

      <h2>8. Contact</h2>
      <p>
        For questions about these terms, reach us via the{' '}
        <Link to="/contact">Contact Us</Link> page.
      </p>
    </LegalLayout>
  )
}

export function CookiePolicyPage() {
  return (
    <LegalLayout title="Cookie Policy" updated="17 August 2026">
      <p>
        This Cookie Policy explains how BREVRO may use cookies and similar
        technologies on our website.
      </p>

      <h2>1. What Are Cookies?</h2>
      <p>
        Cookies are small text files stored on your device when you visit a
        website. They help sites function, remember preferences, and understand
        usage patterns.
      </p>

      <h2>2. How We Use Cookies</h2>
      <p>We may use cookies or similar tools to:</p>
      <ul>
        <li>Keep the website working correctly</li>
        <li>Remember basic preferences during your visit</li>
        <li>Understand traffic and page performance at a high level</li>
      </ul>

      <h2>3. Managing Cookies</h2>
      <p>
        Most browsers let you block or delete cookies through settings. If you
        disable cookies, some website features may not work as expected.
      </p>

      <h2>4. Third-Party Services</h2>
      <p>
        Our site may use third-party tools (for example analytics, hosting, or
        form/database services) that set their own cookies according to their
        policies.
      </p>

      <h2>5. Updates &amp; Contact</h2>
      <p>
        We may update this Cookie Policy periodically. For privacy-related
        questions, see our <Link to="/privacy-policy">Privacy Policy</Link> or
        contact us via <Link to="/contact">Contact Us</Link>.
      </p>
    </LegalLayout>
  )
}

export function ShippingPolicyPage() {
  return (
    <LegalLayout title="Shipping & Delivery" updated="17 August 2026">
      <p>
        BREVRO provides pan India B2B supply for coffee products and private
        labelling programmes. Delivery details are confirmed with each quotation
        or order.
      </p>

      <h2>1. Delivery Coverage</h2>
      <p>
        We support dispatch across India. Lead times depend on product type,
        packing, order volume, and destination.
      </p>

      <h2>2. Order Confirmation</h2>
      <ul>
        <li>Delivery timelines are shared after order confirmation.</li>
        <li>Shipping mode (road/courier/freight) is selected based on volume.</li>
        <li>Special packing requirements should be shared at enquiry stage.</li>
      </ul>

      <h2>3. Risk &amp; Title</h2>
      <p>
        Unless otherwise agreed in writing, risk in goods typically passes in
        accordance with the commercial terms stated on the confirmed order or
        invoice.
      </p>

      <h2>4. Delays</h2>
      <p>
        While we aim for on-time dispatch, delays may occur due to logistics,
        weather, compliance checks, or force majeure events. We will communicate
        material delays where reasonably possible.
      </p>

      <h2>5. Contact</h2>
      <p>
        For delivery questions on an existing enquiry or order, contact us through
        the <Link to="/contact">Contact Us</Link> page.
      </p>
    </LegalLayout>
  )
}
