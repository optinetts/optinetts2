import { Card } from "@/components/ui/card";

const Terms = () => {
  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-5xl font-bold mb-6 animate-fade-in-up">
          Terms & <span className="text-gradient">Conditions</span>
        </h1>
        <p className="text-muted-foreground mb-12 animate-fade-in">
          Last updated: {new Date().toLocaleDateString()}
        </p>

        <Card className="p-8 bg-card/50 backdrop-blur animate-fade-in space-y-8">
          <section>
            <h2 className="text-2xl font-bold mb-4">1. Acceptance of Terms</h2>
            <p className="text-muted-foreground">
              By accessing and using WaveNet's services, you accept and agree to be bound by the
              terms and provisions of this agreement. If you do not agree to these terms, please
              do not use our services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">2. Service Description</h2>
            <p className="text-muted-foreground">
              WaveNet provides high-speed fiber internet connectivity services. We reserve the
              right to modify, suspend, or discontinue any aspect of our services at any time
              without prior notice.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">3. User Obligations</h2>
            <p className="text-muted-foreground mb-4">You agree to:</p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
              <li>Provide accurate and complete registration information</li>
              <li>Maintain the security of your account credentials</li>
              <li>Use the service in compliance with all applicable laws</li>
              <li>Not use the service for any unlawful or prohibited activities</li>
              <li>Not interfere with or disrupt the service or servers</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">4. Payment Terms</h2>
            <p className="text-muted-foreground">
              Service fees are billed monthly in advance. You authorize us to charge your
              designated payment method each billing cycle. Failure to pay may result in service
              suspension or termination.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">5. Service Level Agreement</h2>
            <p className="text-muted-foreground">
              We strive to maintain 99.9% uptime for our services. Scheduled maintenance will be
              announced in advance. We are not liable for outages caused by circumstances beyond
              our reasonable control.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">6. Acceptable Use Policy</h2>
            <p className="text-muted-foreground mb-4">
              You may not use our service for:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
              <li>Illegal activities or content distribution</li>
              <li>Sending spam or unsolicited communications</li>
              <li>Hosting malware or conducting cyber attacks</li>
              <li>Violating intellectual property rights</li>
              <li>Any activity that disrupts service to others</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">7. Termination</h2>
            <p className="text-muted-foreground">
              You may cancel your service at any time without penalty. We reserve the right to
              suspend or terminate your service for violation of these terms or non-payment.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">8. Limitation of Liability</h2>
            <p className="text-muted-foreground">
              WaveNet shall not be liable for any indirect, incidental, special, consequential,
              or punitive damages resulting from your use or inability to use the service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">9. Changes to Terms</h2>
            <p className="text-muted-foreground">
              We reserve the right to modify these terms at any time. We will notify users of
              significant changes via email or service notification. Continued use of the service
              after changes constitutes acceptance of the new terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">10. Contact Information</h2>
            <p className="text-muted-foreground">
              For questions about these Terms & Conditions, contact us:
            </p>
            <ul className="space-y-2 text-muted-foreground mt-4">
              <li>Email: legal@wavenet.com</li>
              <li>Phone: +1 (888) 338-6402</li>
              <li>Address: 123 Internet Blvd, Tech City, TC 12345</li>
            </ul>
          </section>
        </Card>
      </div>
    </div>
  );
};

export default Terms;
