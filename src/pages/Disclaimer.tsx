import LegalPage from "@/components/LegalPage";

const Disclaimer = () => (
  <LegalPage
    title="Disclaimer — BizinessInfo"
    description="Read the BizinessInfo disclaimer explaining that our free YouTube tools provide suggestions only and do not guarantee views, rankings, or monetization results."
    path="/disclaimer"
    heading="Disclaimer"
    breadcrumbLabel="Disclaimer"
    updated="July 6, 2026"
  >
    <p>
      The information and tools on BizinessInfo are provided for general informational and educational purposes
      only. While we work hard to keep the outputs helpful, accurate, and up to date, we make no representations
      or warranties of any kind about their completeness, accuracy, reliability, or suitability for your videos.
    </p>

    <h2>No affiliation with YouTube</h2>
    <p>
      BizinessInfo is an independent tool provider and is not affiliated with, endorsed by, or sponsored by
      YouTube, Google, or Alphabet Inc. "YouTube" and related marks are trademarks of their respective owners.
    </p>

    <h2>No guarantee of results</h2>
    <p>
      YouTube growth depends on many factors including content quality, thumbnails, publishing consistency,
      audience retention, and platform algorithms. Using our tools does not guarantee views, subscribers, watch
      time, rankings, or monetization outcomes.
    </p>

    <h2>External links</h2>
    <p>
      Our pages may link to third-party websites for context or reference. We do not control those sites and are
      not responsible for their content, accuracy, or privacy practices.
    </p>

    <h2>No professional advice</h2>
    <p>
      Nothing on this site should be considered legal, financial, business, or professional advice. Consult a
      qualified professional before making decisions based on content produced by our tools.
    </p>

    <h2>Contact</h2>
    <p>
      For questions about this disclaimer, email <a href="mailto:hello@bizinessinfo.com">hello@bizinessinfo.com</a>.
    </p>
  </LegalPage>
);

export default Disclaimer;