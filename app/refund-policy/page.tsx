import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalPage';
import { SUPPORT_EMAIL, SUPPORT_LINK } from '@/lib/data/support';

export const metadata: Metadata = {
  title: 'Refund Policy',
  description: 'Current free access and planned subscription refund and cancellation information for Zaibi Tools Pro.',
  alternates: { canonical: '/refund-policy' }
};

export default function RefundPolicyPage() {
  return (
    <LegalPage title="Refund Policy" updated="December 28, 2026">
      <h2>Current availability</h2>
      <p>Zaibi Tools offers 15 free browser tools. Pro memberships are planned but are not available for purchase. We are not accepting payments or charging subscriptions on this site. There are no Zaibi Tools Pro purchases to refund at this stage.</p>
      <h2>Refunds after Pro launches</h2>
      <p>Our intended payment provider is Paddle, which acts as the seller of record for supported transactions. Once paid subscriptions are available, purchases made through Paddle will be governed by its <a href="https://www.paddle.com/legal/refund-policy">Refund Policy</a> and applicable law. Eligibility depends on the transaction, the applicable refund period and local consumer protections. A discretionary refund request is not a guarantee of a refund. Mandatory consumer rights are unaffected.</p>
      <h2>How to request a refund</h2>
      <p>For a future Paddle purchase, use the support link in the payment receipt or visit <a href="https://paddle.net/">Paddle buyer support</a>. Include the transaction reference and a description of the issue. Do not send card numbers. If a refund is granted, access to the corresponding paid product may end.</p>
      <h2>Subscription cancellation</h2>
      <p>The planned monthly and annual memberships renew until cancelled. Once purchases are available, cancellation can be requested through Paddle's customer portal or buyer support. Cancellation stops the next renewal and generally takes effect when the current paid billing period ends. Cancellation is not itself a refund request.</p>
      <h2>Questions about Zaibi Tools</h2>
      <p>For product questions or support, email <a href={SUPPORT_LINK}>{SUPPORT_EMAIL}</a>. For a future Paddle payment or refund, use the Paddle buyer support process described above.</p>
      <h2>Before purchasing</h2>
      <p>Read the <a href="/pricing">planned pricing and feature details</a>, <a href="/terms">Terms of Use</a> and <a href="/privacy">Privacy Policy</a>. We will review this page before enabling real checkout. All existing free tools remain free to use without an account.</p>
    </LegalPage>
  );
}