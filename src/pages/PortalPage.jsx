import { GcdsButton, GcdsHeading, GcdsLink, GcdsText } from '@gcds-core/components-react';
import DemoNotices from '../components/DemoNotices.jsx';
import PageIntro from '../components/PageIntro.jsx';
import { useDemoNavigate } from '../hooks/useDemoRoute.js';

export default function PortalPage() {
  const navigate = useDemoNavigate();

  return (
    <div className="d-grid gap-600">
      <PageIntro
        title="Your portal"
        description="This sample dashboard contains fictional information only."
      />
      <DemoNotices />
      <section id="applications" className="d-grid gap-300">
        <GcdsHeading tag="h2">Applications</GcdsHeading>
        <GcdsText>One fictional sample application is ready to explore.</GcdsText>
        <GcdsButton
          type="button"
          buttonRole="primary"
          onGcdsClick={() => navigate('/applications/new/frequency')}
        >
          Open the sample application
        </GcdsButton>
      </section>
      <nav aria-label="On this page" className="d-grid gap-300">
        <GcdsHeading tag="h2">On this page</GcdsHeading>
        <ul className="list-disc mb-300">
          <li><GcdsLink href="#applications">Applications</GcdsLink></li>
          <li><GcdsLink href="#licences">Licences</GcdsLink></li>
          <li><GcdsLink href="#payments">Payments</GcdsLink></li>
          <li><GcdsLink href="#compliance">Compliance</GcdsLink></li>
        </ul>
      </nav>
      <section id="licences" className="d-grid gap-300">
        <GcdsHeading tag="h2">Licences</GcdsHeading>
        <GcdsText>No sample licence records are available.</GcdsText>
      </section>
      <section id="payments" className="d-grid gap-300">
        <GcdsHeading tag="h2">Payments</GcdsHeading>
        <GcdsText>No payment information or actions are connected.</GcdsText>
      </section>
      <section id="compliance" className="d-grid gap-300">
        <GcdsHeading tag="h2">Compliance</GcdsHeading>
        <GcdsText>No sample compliance items are available.</GcdsText>
      </section>
    </div>
  );
}
