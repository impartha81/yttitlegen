import LegalPage from "@/components/LegalPage";

const PrivacyPolicy = () => (
  <LegalPage
    title="Privacy Policy — BizinessInfo"
    description="Read the BizinessInfo Privacy Policy to understand what limited data we collect, how cookies and analytics work, and how your information is protected."
    path="/privacy-policy"
    heading="Privacy Policy"
    breadcrumbLabel="Privacy Policy"
    updated="July 6, 2026"
  >
    <p>
      BizinessInfo ("we", "our", "us") operates this website. This Privacy Policy explains what information we
      collect when you use our free tools, how we use it, and the choices you have. We do not require an account
      to use any of our tools.
    </p>

    <h2>Information we collect</h2>
    <ul>
      <li><strong>Inputs you provide.</strong> Topics and category selections you type into our generators are processed in your browser to produce results. We do not store the topics you enter.</li>
      <li><strong>Usage data.</strong> Standard analytics such as pages viewed, browser type, device type, referrer, and approximate location (country/region).</li>
      <li><strong>Cookies and similar technologies.</strong> Small text files used to keep the site working and to power analytics.</li>
    </ul>

    <h2>How we use information</h2>
    <ul>
      <li>To provide, maintain, and improve the tools.</li>
      <li>To understand aggregated traffic patterns and fix bugs.</li>
      <li>To secure the site against abuse and spam.</li>
    </ul>

    <h2>Analytics and third-party services</h2>
    <p>
      We use privacy-respecting analytics providers such as Microsoft Clarity and search engine webmaster tools
      (Google Search Console, Bing Webmaster Tools, Yandex Webmaster) to understand aggregate usage and index our
      pages. These services may set their own cookies subject to their privacy policies.
    </p>

    <h2>Cookies</h2>
    <p>
      Cookies are used for basic site functionality and analytics. You can disable cookies in your browser settings
      at any time; the tools will continue to work.
    </p>

    <h2>Data sharing</h2>
    <p>
      We do not sell your personal information. We share limited data only with service providers that help us run
      the website (for example, analytics and hosting providers) under standard confidentiality obligations.
    </p>

    <h2>Data retention</h2>
    <p>
      Because we do not require accounts and do not store your generator inputs, we retain only aggregated
      analytics data for as long as needed to operate and improve the service.
    </p>

    <h2>Your rights</h2>
    <p>
      Depending on where you live, you may have rights to access, correct, or delete personal data. Contact us at
      <a href="mailto:privacy@bizinessinfo.com"> privacy@bizinessinfo.com</a> to make a request.
    </p>

    <h2>Children's privacy</h2>
    <p>
      Our services are not directed to children under 13, and we do not knowingly collect personal information
      from children.
    </p>

    <h2>Changes to this policy</h2>
    <p>
      We may update this Privacy Policy from time to time. The "Last updated" date at the top reflects the most
      recent revision.
    </p>

    <h2>Contact</h2>
    <p>
      Questions about this policy? Email <a href="mailto:privacy@bizinessinfo.com">privacy@bizinessinfo.com</a>.
    </p>
  </LegalPage>
);

export default PrivacyPolicy;