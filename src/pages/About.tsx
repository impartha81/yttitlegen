import { Link } from "react-router-dom";
import LegalPage from "@/components/LegalPage";

const About = () => (
  <LegalPage
    title="About BizinessInfo — Free YouTube SEO Tools"
    description="Learn about BizinessInfo, the team behind the free YouTube Title, Keyword, and Description Generators helping creators rank videos and grow their channels."
    path="/about"
    heading="About BizinessInfo"
    breadcrumbLabel="About"
    updated="July 6, 2026"
  >
    <p>
      BizinessInfo builds simple, free tools that help YouTube creators grow. Our mission is to make
      professional YouTube SEO accessible to anyone — no signup, no paywall, no data collection games.
    </p>
    <h2>Who we are</h2>
    <p>
      We're a small independent team of creators, marketers, and engineers who have spent years growing
      YouTube channels across gaming, finance, tech, and education. We built these tools because the paid
      YouTube SEO suites were expensive and overkill for the one job creators actually need done — writing
      titles, keywords, and descriptions that rank.
    </p>
    <h2>What we build</h2>
    <ul>
      <li><Link to="/youtube-title-generator">YouTube Title Generator</Link> — instant, click-worthy, SEO-friendly titles.</li>
      <li><Link to="/youtube-keyword-generator">YouTube Keyword Generator</Link> — long-tail keyword research.</li>
      <li><Link to="/youtube-description-generator">YouTube Description Generator</Link> — full descriptions with chapters and tags.</li>
    </ul>
    <h2>Our principles</h2>
    <ul>
      <li><strong>Free forever.</strong> Every core tool stays free, unlimited, and signup-free.</li>
      <li><strong>Creator-first.</strong> If it doesn't move the needle for a creator, we don't ship it.</li>
      <li><strong>Privacy-respecting.</strong> We don't sell data. See our <Link to="/privacy-policy">Privacy Policy</Link>.</li>
    </ul>
    <h2>Contact us</h2>
    <p>
      Questions, feedback, or partnership ideas? Head to our <Link to="/contact">contact page</Link>.
    </p>
  </LegalPage>
);

export default About;