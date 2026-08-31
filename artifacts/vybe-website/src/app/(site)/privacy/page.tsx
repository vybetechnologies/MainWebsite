import { LegalPage } from '@/components/shared/legal-page';
import { CONTACT } from '@/lib/contact-info';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Privacy Policy',
  description:
    'How VYBE Technologies collects, uses, and protects information for visitors and customers.',
  path: '/privacy',
});

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      description="How we collect, use, and protect information across our website and services."
      lastUpdated="August 30, 2026"
    >
      <p>
        VYBE Technologies Inc. (&ldquo;VYBE,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or
        &ldquo;our&rdquo;) respects your privacy. This policy explains what information we
        collect through vybetechnologies.net and the services we currently operate through it
        (the &ldquo;Services&rdquo;), how we use it, and the choices available to you.
      </p>
      <p>
        The Services include our website, Tech Rescue, contact and career forms, product-interest
        and launch notifications, customer accounts, shop and checkout, and business-solutions
        inquiries. Products listed as In Development, Coming Soon, or Concept — including VYBE
        HUB, VYBE ID, VYBE Key, VYBE Mail, VYBE Circle, VYBE Sound, and VYBE TV — are not fully
        launched. When you ask to be notified about a product, we collect what you submit so we
        can contact you about that product. When a product launches with additional data
        practices, we will update this policy.
      </p>

      <h2>Information you provide to us</h2>
      <p>We collect information you choose to give us directly, including:</p>
      <ul>
        <li>
          <strong>Contact and inquiry details</strong> — name, email address, phone number, and
          message when you submit a contact form. Inquiry types include General, Customer Support,
          Business Sales, Partnerships, Press, Careers, and Legal.
        </li>
        <li>
          <strong>Product interest / launch notifications</strong> — when you ask to be notified
          that a product is shipping, those requests go through our contact form. We collect the
          details you submit so we can follow up about that product.
        </li>
        <li>
          <strong>Service details</strong> — a description of the issue, device type, brand/model,
          and preferred appointment details when you request a Tech Rescue repair or support visit.
        </li>
        <li>
          <strong>Photos you upload</strong> — if you attach a photo of a device to a Tech Rescue
          request to help us diagnose the issue before your appointment.
        </li>
        <li>
          <strong>Career and interest submissions</strong> — name, email, phone, area of interest,
          resume, cover letter, LinkedIn or portfolio links, and availability you submit through
          our Careers page.
        </li>
        <li>
          <strong>Account information</strong> — if you create a customer account, our
          authentication provider, Clerk, collects the details you provide at sign-up and in
          your profile, typically your name, email address, password or sign-in method, and any
          photo or organization details you add.
        </li>
        <li>
          <strong>Shop and order information</strong> — items in your cart, quantities, amounts,
          and your email if you are signed in, when you check out. Payment card details are
          entered in Square&rsquo;s checkout form. VYBE does not store full card numbers. Tech
          Rescue also offers an optional deposit paid through Square.
        </li>
        <li>
          <strong>SMS consent</strong> — your mobile number and SMS consent when you opt in to
          our text messaging program.
        </li>
      </ul>

      <h2>Information we collect automatically</h2>
      <p>
        We keep automatic data collection to a minimum. Our website records an anonymous count of
        page views per page and per day so we can understand which parts of the site are useful —
        this record contains only the page path and a date, never an IP address, device
        identifier, or any other visitor-specific data, and it does not use cookies, local
        storage, or any other tracking technology.
      </p>
      <p>
        When you sign in, create an account, use the shop, or check out, our site and service
        providers may use essential cookies or local storage to keep you signed in, protect
        against abuse, remember your cart, and complete checkout. Clerk uses session cookies for
        account authentication. Square uses essential cookies or similar storage for secure
        payment. Your cart is stored in your browser&rsquo;s local storage until you clear it.
        These are needed for the features you choose to use. We do not use advertising cookies,
        analytics pixels, or other tracking cookies, and we do not sell personal information. We
        do not show a cookie-consent banner.
      </p>
      <p>
        Our hosting and infrastructure providers may keep standard server logs (such as request
        timestamps) for security and reliability purposes; we do not use these logs for analytics
        or advertising.
      </p>

      <h2>How we use your information</h2>
      <ul>
        <li>To respond to contact, booking, career, business, partnership, press, and legal inquiries and to schedule Tech Rescue appointments.</li>
        <li>To send booking confirmations and service-related updates about a request you submitted.</li>
        <li>To send product-launch or waitlist updates you asked for.</li>
        <li>To operate customer accounts and show you related repairs, applications, and cart activity.</li>
        <li>To fulfill shop orders and process payments through Square.</li>
        <li>To route your message to the right team (for example, support versus careers).</li>
        <li>To maintain, secure, and improve our website and Services.</li>
        <li>To comply with legal obligations and enforce our Terms of Service.</li>
      </ul>
      <p>We do not sell your personal information, and we do not use it for third-party advertising.</p>

      <h2>How we share your information</h2>
      <p>We share information only as needed to operate our business:</p>
      <ul>
        <li>
          <strong>Service providers</strong> — Clerk (customer accounts and authentication),
          Square (payments and checkout), email delivery (for booking, contact, and career
          notifications), object storage (for uploaded photos and resumes), and
          hosting/infrastructure providers, each bound to use your data only to provide services
          to us.
        </li>
        <li><strong>Legal and safety</strong> — when required by law, subpoena, or to protect the rights, property, or safety of VYBE, our customers, or others.</li>
        <li><strong>Business transfers</strong> — if VYBE is involved in a merger, acquisition, or sale of assets, in which case we will notify you of any material change to how your information is handled.</li>
      </ul>

      <h2>Data retention</h2>
      <p>
        We retain booking, contact, career, product-interest, account, and order records for as
        long as reasonably necessary to respond to your request, provide the Services, and meet
        legal, accounting, or reporting requirements. Clerk retains account data as our
        authentication provider. Square retains payment and order records needed to process
        charges and receipts. Anonymous, aggregate page-view counts are retained for internal
        reporting purposes and are not tied to any individual.
      </p>

      <h2>Text messaging (SMS) communications</h2>
      <p>
        VYBE offers an optional text messaging (SMS) program to help keep you informed about
        booking confirmations, appointment reminders, and service updates. Message and data
        rates may apply based on your mobile carrier plan, and message frequency varies depending
        on your interactions with us.
      </p>
      <h3>How you opt in</h3>
      <p>You may opt in to receive text messages from VYBE in any of the following ways:</p>
      <ul>
        <li>
          By checking an SMS consent checkbox when one is shown on a form and submitting your
          mobile number.
        </li>
        <li>By providing your mobile number and affirmatively agreeing to text updates over the phone.</li>
        <li>By providing your mobile number and consent on a service intake form in person.</li>
      </ul>
      <p>
        Consent to receive text messages is never a condition of purchasing any service or
        product from us. By opting in, you confirm that you are the account holder or authorized
        user for the mobile number provided, and you agree to receive automated and/or manually
        sent text messages from VYBE related to your bookings, appointments, and account activity.
      </p>
      <h3>How you opt out</h3>
      <p>You can opt out of text messages from VYBE at any time, using any of these methods:</p>
      <ul>
        <li>
          Reply <strong>STOP</strong> or <strong>QUIT</strong> to any text message you receive
          from us. You will get one final confirmation message and then receive no further texts.
        </li>
        <li>
          Contact us at {CONTACT.email} or {CONTACT.phoneDisplay} and ask to be removed from our
          text messaging program.
        </li>
      </ul>
      <p>
        If you opt out, we may still need to contact you by phone or email regarding an active
        appointment or open invoice, since opting out of text messages does not opt you out of
        necessary service communications. Reply <strong>HELP</strong> to any text message from us
        for assistance.
      </p>
      <p>
        Our text program is intended to work with most major U.S. mobile carriers. Carriers are
        not liable for delayed or undelivered messages. Your phone number and SMS consent status
        are never shared or sold to any third party for their own marketing purposes.
      </p>

      <h2>Your choices and rights</h2>
      <p>
        You may ask us to access, correct, or delete the personal information you have provided to
        us by contacting {CONTACT.email}. Depending on your state of residence, you may have
        additional rights under applicable privacy law; we will honor valid requests to the extent
        required by law.
      </p>

      <h2>Data security</h2>
      <p>
        We use reasonable administrative and technical safeguards designed to protect the
        information we hold. No method of transmission or storage is completely secure, so we
        cannot guarantee absolute security.
      </p>

      <h2>Children&rsquo;s privacy</h2>
      <p>
        Our Services are intended for individuals who are at least 18 years old, or businesses
        acting through an authorized adult representative. We do not knowingly collect personal
        information from children under 13.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        We may update this Privacy Policy from time to time. The &ldquo;Last updated&rdquo; date
        above reflects the most recent revision. Material changes will be reflected on this page.
      </p>

      <h2>Contact us</h2>
      <p>
        Questions about this policy or your information? Reach us at{' '}
        <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>, by phone at{' '}
        <a href={`tel:${CONTACT.phoneTel}`}>{CONTACT.phoneDisplay}</a>, or by mail at{' '}
        {CONTACT.addressLine1}, {CONTACT.addressLine2}. You can also send a Legal inquiry through
        our <a href="/contact">contact form</a>.
      </p>
    </LegalPage>
  );
}
