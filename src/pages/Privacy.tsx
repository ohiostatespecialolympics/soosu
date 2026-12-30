const Privacy = () => {
  return (
    <div className="min-h-screen bg-background px-5 sm:px-8 md:px-12 py-16 sm:py-24">
      <div className="mx-auto max-w-2xl">
        <p className="font-montserrat text-[11px] uppercase tracking-[0.22em] text-primary mb-5">
          Legal
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-medium tracking-[-0.02em] mb-4">
          Privacy Policy
        </h1>
        <p className="font-montserrat text-sm text-muted-foreground mb-12">
          Last updated: December 30, 2026
        </p>

        <div className="space-y-10 font-montserrat text-muted-foreground leading-relaxed">
          <section>
            <h2 className="font-display text-2xl font-medium text-foreground mb-3 tracking-tight">Introduction</h2>
            <p>
              Special Olympics at The Ohio State University ("we," "us," or "our") respects your privacy. This Privacy Policy explains what information we collect, how we use it, who can see it, and how you can delete it when you use our website at soosu.org (the "Site") or the Special Olympics at Ohio State mobile app (the "App").
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-medium tracking-tight text-foreground mb-3">Information We Collect</h2>
            <p className="mb-3">
              We collect the following types of information:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-1">
              <li>
                <strong className="text-foreground">Account Information:</strong> When you create an account in the App or on the Site, we collect your email address and sign-in details through Supabase, which handles sign-in for us. If you sign in with Apple or Google, we receive the name and email address you authorize that service to share, and Google may also share your profile picture. If you use Apple's "Hide My Email," we receive a relay address instead of your own.
              </li>
              <li>
                <strong className="text-foreground">Profile Information:</strong> Your full name and, if you choose to add them, your phone number, whether you can drive others, and how many seats you have.
              </li>
              <li>
                <strong className="text-foreground">Club Activity:</strong> The sports you sign up for, your RSVPs to events, the rides you offer or join (including the pickup details and any note you write), and the notifications sent to you.
              </li>
              <li>
                <strong className="text-foreground">Safety Reports and Blocks:</strong> If you report a ride, we keep your report, the reason you gave, and a copy of what the ride said. If you block someone, we keep that choice so we can apply it.
              </li>
              <li>
                <strong className="text-foreground">Officer Records:</strong> For club officers, the position you hold, tasks assigned to you, any photo or biography added to our leadership page, and any reimbursement requests and receipts you submit.
              </li>
              <li>
                <strong className="text-foreground">Contact Information:</strong> When you use our contact form, we collect your name, email address, subject, and message. This is processed through Formspree and sent to our team.
              </li>
              <li>
                <strong className="text-foreground">Donation Information:</strong> Online donations are processed by Stripe. We do not store full credit card details on our servers.
              </li>
              <li>
                <strong className="text-foreground">Usage Information:</strong> We use Vercel Analytics and Speed Insights to collect information such as the pages viewed, device type, browser type, and how quickly pages load. If crash reporting is turned on, we also receive details of errors in the App, with email addresses and phone numbers removed.
              </li>
            </ul>
            <p className="mt-3">
              The App does not collect your precise location or your contacts. It uses your camera or photo library only when you choose a photo to upload.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-medium tracking-tight text-foreground mb-3">How We Use Your Information</h2>
            <p className="mb-3">
              We use the information we collect to:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-1">
              <li>Run your account and the member portal, including schedules, sport sign-ups, RSVPs, and rides.</li>
              <li>Let club officers contact you about practices, events, and changes.</li>
              <li>Send notifications in the App and, for some updates, by email.</li>
              <li>Review reports and keep members safe, including removing rides or suspending accounts.</li>
              <li>Respond to your inquiries.</li>
              <li>Process donations and officer reimbursements, and keep the club's financial records.</li>
              <li>Understand how the Site and App are used, fix problems, and improve them.</li>
              <li>Comply with legal obligations and enforce our terms.</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-2xl font-medium tracking-tight text-foreground mb-3">Who Can See Your Information</h2>
            <ul className="list-disc list-inside space-y-2 ml-1">
              <li>
                <strong className="text-foreground">Club officers:</strong> Officers with roster access can see members' names, email addresses, and phone numbers, and the reports members send, so they can coordinate the club and keep it safe.
              </li>
              <li>
                <strong className="text-foreground">Other members:</strong> Other members cannot see your email address or phone number. If you offer a ride, members can see your name, the pickup details, your note, and how many seats are open. We do not tell someone that you reported or blocked them.
              </li>
              <li>
                <strong className="text-foreground">Service providers:</strong> The companies listed below process information to provide their services to us.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-2xl font-medium tracking-tight text-foreground mb-3">Cookies and Tracking Technologies</h2>
            <p>
              We use cookies and similar storage in your browser or in the App to keep you signed in and remember your settings, such as accessibility choices. You can control cookies through your browser settings. Disabling them may affect certain features. We do not use your information for advertising or track you across other companies' apps and websites.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-medium tracking-tight text-foreground mb-3">Third-Party Services</h2>
            <p className="mb-3">
              We rely on these providers to operate our services. Each one's use of information is governed by its own privacy policy.
            </p>
            <ul className="list-disc list-inside space-y-2 ml-1">
              <li>
                <strong className="text-foreground">Supabase:</strong> database hosting, sign-in, and server functions.
              </li>
              <li>
                <strong className="text-foreground">Vercel:</strong> web hosting and analytics.
              </li>
              <li>
                <strong className="text-foreground">Apple and Google:</strong> optional sign-in.
              </li>
              <li>
                <strong className="text-foreground">Resend:</strong> email notifications.
              </li>
              <li>
                <strong className="text-foreground">Formspree:</strong> contact form messages.
              </li>
              <li>
                <strong className="text-foreground">Stripe:</strong> online donations.
              </li>
              <li>
                <strong className="text-foreground">Sentry:</strong> App error reports, if crash reporting is turned on.
              </li>
            </ul>
            <p className="mt-3">
              We do not sell, rent, or trade your personal information.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-medium tracking-tight text-foreground mb-3">Data Security</h2>
            <p>
              We implement reasonable administrative, technical, and physical safeguards to protect your personal information. This includes using encrypted connections (HTTPS), secure authentication methods, and access controls for admin functionality. However, no method of transmission over the internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-medium tracking-tight text-foreground mb-3">Deleting Your Account</h2>
            <p>
              You can delete your account at any time in the App or on the Site. Open <strong className="text-foreground">Profile</strong> and choose <strong className="text-foreground">Delete my account</strong>. This permanently deletes your account, profile, the club roster entry linked to it, sport sign-ups, RSVPs, rides you offered or joined, notifications, officer positions, blocks, and reports about you.
            </p>
            <p className="mt-3">
              We keep reimbursement requests, budgets, and receipts that officers submitted, because the club needs them for its financial records. A report you sent about someone else stays with our officers without your name on it.
            </p>
            <p className="mt-3">
              A roster entry or leadership page listing that an officer added by hand may remain. To have it removed, or to ask us to delete any other information, email <a href="mailto:legal@soosu.org" className="text-primary hover:underline a11y-contrast:underline">legal@soosu.org</a>.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-medium tracking-tight text-foreground mb-3">Data Retention</h2>
            <p>
              We keep account and profile information until you delete your account, unless a longer period is required or permitted by law. Contact form submissions and event records are typically retained for the duration of the academic year plus one additional year for record-keeping, after which they may be anonymized or deleted.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-medium tracking-tight text-foreground mb-3">Your Rights and Choices</h2>
            <p className="mb-3">Depending on your location, you may have the right to:</p>
            <ul className="list-disc list-inside space-y-2 ml-1">
              <li>Access the personal information we hold about you.</li>
              <li>Request correction of inaccurate or incomplete information.</li>
              <li>Request deletion of your personal information, subject to legal obligations.</li>
              <li>Opt out of certain communications (e.g., event newsletters).</li>
              <li>Withdraw consent for processing where consent is the legal basis.</li>
            </ul>
            <p className="mt-3">
              To exercise these rights, please contact us at <a href="mailto:legal@soosu.org" className="text-primary hover:underline a11y-contrast:underline">legal@soosu.org</a>.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-medium tracking-tight text-foreground mb-3">Children's Privacy</h2>
            <p>
              The Site and the App are not directed to children under 13, and we do not knowingly collect personal information from children under 13. If you believe we have inadvertently collected such information, please contact us immediately so we can delete it.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-medium tracking-tight text-foreground mb-3">Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. The updated version will be indicated by a revised "Last updated" date at the top of this page. We encourage you to review this policy periodically.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-medium tracking-tight text-foreground mb-3">Contact Us</h2>
            <p>
              If you have questions or concerns about this Privacy Policy or our data practices, please contact us at:
            </p>
            <p className="mt-2">
              <strong className="text-foreground">Email:</strong>{" "}
              <a href="mailto:legal@soosu.org" className="text-primary hover:underline a11y-contrast:underline">legal@soosu.org</a>
              <br />
              <strong className="text-foreground">Address:</strong> Ohio Union, 1739 N High St, Columbus, OH 43210
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
