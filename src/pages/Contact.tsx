import { Link } from "react-router-dom";
import LegalPage from "@/components/LegalPage";

const Contact = () => (
  <LegalPage
    title="Contact BizinessInfo — Support, Feedback & Partnerships"
    description="Get in touch with BizinessInfo for support, feature requests, partnership opportunities, or feedback on our free YouTube SEO tools."
    path="/contact"
    heading="Contact BizinessInfo"
    breadcrumbLabel="Contact"
    updated="July 6, 2026"
  >
    <p>
      We'd love to hear from you. Whether you have a bug report, a feature request, or a partnership idea,
      reach out and we'll do our best to reply within a few business days.
    </p>
    <h2>General inquiries</h2>
    <p>
      Email: <a href="mailto:hello@bizinessinfo.com">hello@bizinessinfo.com</a>
    </p>
    <h2>Support</h2>
    <p>
      Something not working the way you expect? Include the tool name, the topic you entered, and a screenshot
      if possible so we can help faster.
    </p>
    <p>
      Support email: <a href="mailto:support@bizinessinfo.com">support@bizinessinfo.com</a>
    </p>
    <h2>Partnerships & press</h2>
    <p>
      For guest features, integrations, and press inquiries: <a href="mailto:press@bizinessinfo.com">press@bizinessinfo.com</a>
    </p>
    <h2>Try the tools</h2>
    <p>
      While you're here, take our free tools for a spin: <Link to="/youtube-title-generator">Title Generator</Link>,{" "}
      <Link to="/youtube-keyword-generator">Keyword Generator</Link>, and{" "}
      <Link to="/youtube-description-generator">Description Generator</Link>.
    </p>
  </LegalPage>
);

export default Contact;