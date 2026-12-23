import { GcdsButton, GcdsText } from '@gcds-core/components-react';
import DemoNotices from '../components/DemoNotices.jsx';
import PageIntro from '../components/PageIntro.jsx';
import { useDemoNavigate } from '../hooks/useDemoRoute.js';

export default function HomePage() {
  const navigate = useDemoNavigate();

  return (
    <div className="d-grid gap-600">
      <div className="d-grid gap-300">
        <PageIntro
          title="NCLL Portal demonstration"
          description="Explore a sample portal and application flow. Authenticated pages were not inspected."
        />
        <DemoNotices />
      </div>
      <section className="d-grid gap-300">
        <GcdsText>
          No account or password is needed. Sample values remain in this page session.
        </GcdsText>
        <GcdsButton type="button" buttonRole="start" onGcdsClick={() => navigate('/portal')}>
          Enter the demo portal
        </GcdsButton>
      </section>
    </div>
  );
}
