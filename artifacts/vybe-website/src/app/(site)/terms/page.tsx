import { LegalPage } from '@/components/shared/legal-page';
import { CONTACT } from '@/lib/contact-info';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Terms of Service',
  description: 'The terms that govern your use of the VYBE Technologies website and services.',
  path: '/terms',
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      description="The terms that govern your use of our website and services."
      lastUpdated="August 30, 2026"
    >
      <p>
        These Terms of Service (&ldquo;Terms&rdquo;) govern your access to and use of
        vybetechnologies.net and the services offered by VYBE Technologies Inc.
        (&ldquo;VYBE,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;), including
        Tech Rescue, contact and career forms, product-interest and launch notifications,
        customer accounts, shop and checkout, and business-solutions inquiries (collectively, the
        &ldquo;Services&rdquo;). By using the site, submitting a form, creating an account, or
        placing an order, you agree to these Terms. If you do not agree, please do not use our
        Services.
      </p>

      <h2>Who can use our Services</h2>
      <p>
        You must be at least 18 years old, or using our Services on behalf of a business with
        authority to bind that business, to submit a booking, contact, or career inquiry, create
        an account, or place an order through our Services.
      </p>

      <h2>Accounts</h2>
      <p>
        You may create a customer account to manage your profile, organization, repairs, and
        applications. You are responsible for your account, for keeping the information you
        provide accurate, and for not sharing your credentials. We may suspend or close an
        account for abuse, fraud, or violation of these Terms.
      </p>

      <h2>Tech Rescue bookings</h2>
      <ul>
        <li>
          A booking request submitted through our website is a request for service, not a
          confirmed appointment, until we contact you to confirm scheduling and pricing.
        </li>
        <li>
          Estimates provided before an in-person diagnosis are approximate. Final pricing is
          based on the actual work performed and will be communicated before we proceed.
        </li>
        <li>
          You are responsible for backing up your data before any repair or service. VYBE is not
          responsible for data loss except where caused by our gross negligence or willful
          misconduct.
        </li>
        <li>
          Photos you upload with a booking request are used solely to help our technicians
          diagnose the issue ahead of your appointment.
        </li>
        <li>
          After you submit a request, you may optionally pay a deposit through Square to
          prioritize your booking. That deposit is described as refundable on the booking form.
        </li>
      </ul>

      <h2>Product interest and waitlists</h2>
      <p>
        Asking to be notified when a product ships is not a purchase, reservation, or guarantee
        of launch, price, or availability. Products listed as In Development, Coming Soon, or
        Concept may change or never ship.
      </p>

      <h2>Shop and checkout</h2>
      <ul>
        <li>
          Adding items to your cart and submitting payment is an offer to buy. Prices and
          availability can change before we accept an order.
        </li>
        <li>
          Checkout is processed by Square. Payment card details are entered in Square&rsquo;s
          form. VYBE does not store full card numbers.
        </li>
        <li>
          If you need to cancel an order or request a refund, contact us at {CONTACT.email}. We
          will work with you on a case-by-case basis.
        </li>
      </ul>

      <h2>Business and managed IT</h2>
      <p>
        These website Terms do not replace a negotiated statement of work, master services
        agreement, or order form. If you have a signed agreement with us for a business or
        managed IT engagement, that agreement controls for that engagement.
      </p>

      <h2>Text messaging (SMS) program</h2>
      <p>
        By opting in to receive text messages from VYBE (see our{' '}
        <a href="/privacy">Privacy Policy</a> for details on how to opt in and out), you agree
        that we may send you automated and/or manually sent text messages about bookings,
        appointments, and account activity at the mobile number you provide. Consent to receive
        text messages is never a condition of purchasing any service or product from us, and
        message and data rates may apply. You can opt out at any time by replying{' '}
        <strong>STOP</strong> to any text message or by contacting us at {CONTACT.email} or{' '}
        {CONTACT.phoneDisplay}.
      </p>

      <h2>Acceptable use</h2>
      <p>When using our Services, you agree not to:</p>
      <ul>
        <li>Submit false, misleading, or fraudulent information in any form or booking request.</li>
        <li>Attempt to interfere with, disrupt, or gain unauthorized access to our website, systems, or data.</li>
        <li>Use automated tools to scrape, spam, or overload our booking, contact, or upload endpoints.</li>
        <li>Abuse accounts, checkout, or other users — including sharing credentials, placing fraudulent orders, or harassing other people.</li>
        <li>Use our Services for any unlawful purpose or in violation of any applicable law.</li>
      </ul>

      <h2>Intellectual property</h2>
      <p>
        The VYBE name, logo, product names, and all content on this website — including text,
        graphics, and design — are owned by VYBE Technologies Inc. or its licensors and are
        protected by intellectual property law. VYBE product names are trademarks of VYBE
        Technologies Inc. You may not reproduce, distribute, or create derivative works from our
        content without our prior written consent, except as necessary to use the Services as
        intended.
      </p>

      <h2>Third-party services</h2>
      <p>
        Our Services may rely on third-party providers, including hosting, email delivery,
        object storage, Clerk (accounts), and Square (payments). We are not responsible for the
        availability or content of third-party services, and your use of them may be subject to
        their own terms.
      </p>

      <h2>Disclaimers</h2>
      <p>
        Our Services are provided &ldquo;as is&rdquo; and &ldquo;as available,&rdquo; without
        warranties of any kind, whether express or implied, including implied warranties of
        merchantability, fitness for a particular purpose, and non-infringement, to the fullest
        extent permitted by law. Products shown as In Development, Coming Soon, or Concept may
        change or never ship.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the fullest extent permitted by law, VYBE Technologies Inc. will not be liable for any
        indirect, incidental, special, consequential, or punitive damages arising from your use of
        our Services. Our total liability for any claim relating to the Services will not exceed
        the amount you paid us for the specific service giving rise to the claim.
      </p>

      <h2>Governing law</h2>
      <p>
        These Terms are governed by the laws of the State of North Dakota, without regard to its
        conflict-of-laws principles, and any dispute will be subject to the exclusive jurisdiction
        of the state and federal courts located in North Dakota.
      </p>

      <h2>Changes to these Terms</h2>
      <p>
        We may update these Terms from time to time. The &ldquo;Last updated&rdquo; date above
        reflects the most recent revision. Continued use of our Services after a change
        constitutes acceptance of the updated Terms.
      </p>

      <h2>Contact us</h2>
      <p>
        Questions about these Terms? Reach us at{' '}
        <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> or by phone at{' '}
        <a href={`tel:${CONTACT.phoneTel}`}>{CONTACT.phoneDisplay}</a>. You can also send a Legal
        inquiry through our <a href="/contact">contact form</a>.
      </p>
    </LegalPage>
  );
}
