import {
  GcdsButton,
  GcdsContainer,
  GcdsGrid,
  GcdsHeading,
  GcdsNotice,
} from '@gcds-core/components-react';
import { useNavigate } from 'react-router-dom';

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="page-stack d-grid gap-600">
      <GcdsGrid columns="1fr" columnsTablet="3fr 2fr" gap="600" alignItems="center">
        <section className="page-stack d-grid gap-600">
          <p className="eyebrow">mySPECTRA · NCLL Portal concept</p>
          <GcdsHeading tag="h1">A clearer place to begin</GcdsHeading>
          <p className="lead-copy">
            Explore a sample portal and application journey, redesigned with the Government of
            Canada Design System.
          </p>
          <p>
            This concept demonstrates a possible public entry, portal home, and application
            review flow. It does not represent the live service.
          </p>
          <div className="form-actions d-flex flex-wrap align-items-center gap-300">
            <GcdsButton
              type="button"
              buttonRole="start"
              onGcdsClick={() => navigate('/portal')}
            >
              Enter the demo portal
            </GcdsButton>
            <a href="#about-demo">About this demo</a>
          </div>
        </section>

        <GcdsContainer border padding="600" className="hero-panel">
          <GcdsHeading tag="h2">A safe, simulated walkthrough</GcdsHeading>
          <ul className="plain-list">
            <li>No account or password is required</li>
            <li>Sample information is fictional</li>
            <li>No application information is sent to a service</li>
          </ul>
          <p className="small-copy">
            Use the demo entrance above to explore the portal and a representative application
            process.
          </p>
        </GcdsContainer>
      </GcdsGrid>

      <GcdsNotice noticeRole="info" noticeTitle="No sign-in in this prototype" noticeTitleTag="h2">
        Choose “Enter the demo portal” to continue. This control only opens a local sample
        dashboard; it does not authenticate or contact mySPECTRA.
      </GcdsNotice>

      <section id="about-demo" className="page-stack d-grid gap-600">
        <GcdsHeading tag="h2">About this concept</GcdsHeading>
        <p>
          The authenticated portal and application pages were not inspected. All process steps
          and fields in this walkthrough are illustrative, not official instructions or
          requirements.
        </p>
      </section>
    </div>
  );
}
