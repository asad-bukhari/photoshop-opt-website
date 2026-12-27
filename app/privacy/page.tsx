import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalPage';
import { SUPPORT_EMAIL, SUPPORT_LINK } from '@/lib/data/support';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How Zaibi Tools handles data: your chosen files are processed in the browser and are not uploaded. The site uses analytics.',
  alternates: { canonical: '/privacy' },
  robots: { index: true, follow: true }
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="December 28, 2026">
      <p>
        Zaibi Tools (&quot;we&quot;, &quot;us&quot;) operates zaibitools.com. This policy explains what information is
        processed when you use our browser-based image, PDF and document tools.
      </p>

      <h2>Your files stay in your browser</h2>
      <p>
        All image compression, format conversion, and CNIC print layout processing runs locally in your web browser
        using the HTML5 Canvas API. The tools do not upload, transmit, store, or give us access to the images, identity
        documents, or files you load into them.
      </p>

      <h2>Information we process</h2>
      <p>All 15 free tools work without an account. Sign-in and checkout are disabled on this site. The Pro pages describe features only. We do not create account or billing records through these pages. We may process:</p>
      <ul>
        <li>
          Aggregated usage analytics (pages viewed, approximate region, device type) through Google Analytics 4 and
          Ahrefs Analytics.
        </li>
        <li>Standard server logs from our hosting provider, which may include IP address and user agent.</li>
      </ul>

      <h2>Third-party services</h2>
      <p>
        We use Google Analytics and Ahrefs Analytics for measurement and may load third-party libraries, such as jsPDF,
        from content delivery networks to power specific export features. These providers have their own privacy
        policies.
      </p>

      <h2>Children&apos;s privacy</h2>
      <p>
        These tools are not directed to children under 13. We do not knowingly collect personal information from
        children.
      </p>

      <h2>Privacy questions</h2>
      <p>For questions about this policy, email <a href={SUPPORT_LINK}>{SUPPORT_EMAIL}</a>. If you contact support, we receive your email address and the message you send. Please do not include sensitive documents or payment details.</p>
      <h2>Changes to this policy</h2>
      <p>
        We may update this policy from time to time. Material changes will be reflected by the &quot;last updated&quot;
        date above.
      </p>
    </LegalPage>
  );
}
