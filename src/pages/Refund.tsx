import { Card } from "@/components/ui/card";

const Refund = () => {
  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-5xl font-bold mb-6 animate-fade-in-up">
          Refund <span className="text-gradient">Policy</span>
        </h1>
        <p className="text-muted-foreground mb-12 animate-fade-in">
          Last updated: {new Date().toLocaleDateString()}
        </p>

        <Card className="p-8 bg-card/50 backdrop-blur animate-fade-in space-y-8">
          <section>
            <h2 className="text-2xl font-bold mb-4">1. Money-Back Guarantee</h2>
            <p className="text-muted-foreground">
              WaveNet offers a 30-day money-back guarantee on all new service installations. If
              you're not completely satisfied with our service within the first 30 days, we'll
              provide a full refund of your monthly service fees.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">2. Eligibility for Refunds</h2>
            <p className="text-muted-foreground mb-4">
              Refunds are available under the following conditions:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
              <li>Request made within 30 days of service activation</li>
              <li>No excessive bandwidth usage or terms violations</li>
              <li>Service issues not resolved after troubleshooting attempts</li>
              <li>Service unavailability exceeding our SLA commitments</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">3. Non-Refundable Items</h2>
            <p className="text-muted-foreground mb-4">
              The following items are not eligible for refunds:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
              <li>Installation fees (waived for standard installations)</li>
              <li>Equipment purchases (rental equipment must be returned)</li>
              <li>Additional services or add-ons after 30 days</li>
              <li>Fees resulting from terms of service violations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">4. Refund Process</h2>
            <p className="text-muted-foreground mb-4">
              To request a refund:
            </p>
            <ol className="list-decimal list-inside space-y-2 text-muted-foreground ml-4">
              <li>Contact our customer service at +1 (888) 338-6402 or refunds@wavenet.com</li>
              <li>Provide your account information and reason for cancellation</li>
              <li>Return any rental equipment within 14 days</li>
              <li>Refunds are processed within 5-10 business days</li>
            </ol>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">5. Prorated Refunds</h2>
            <p className="text-muted-foreground">
              After the initial 30-day period, we do not offer prorated refunds for partial
              months of service. Your service will remain active until the end of your current
              billing cycle after cancellation.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">6. Service Credits</h2>
            <p className="text-muted-foreground">
              In cases of service disruptions that don't meet our SLA commitments, we may issue
              service credits instead of monetary refunds. Credits will be applied to your
              account automatically.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">7. Equipment Returns</h2>
            <p className="text-muted-foreground">
              All rented equipment must be returned within 14 days of service cancellation.
              Failure to return equipment may result in equipment fees being charged to your
              account. Return shipping labels will be provided.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">8. Billing Disputes</h2>
            <p className="text-muted-foreground">
              If you believe you've been incorrectly charged, please contact our billing
              department within 30 days of the charge. We will investigate and resolve the issue
              promptly.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">9. Refund Method</h2>
            <p className="text-muted-foreground">
              Refunds will be issued to the original payment method used for the purchase.
              Please allow 5-10 business days for the refund to appear in your account.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">10. Contact Us</h2>
            <p className="text-muted-foreground">
              For refund inquiries or questions about this policy:
            </p>
            <ul className="space-y-2 text-muted-foreground mt-4">
              <li>Email: refunds@wavenet.com</li>
              <li>Phone: +1 (888) 338-6402</li>
              <li>Address: 123 Internet Blvd, Tech City, TC 12345</li>
            </ul>
          </section>
        </Card>
      </div>
    </div>
  );
};

export default Refund;
