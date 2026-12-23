import { GcdsButton, GcdsNotice, GcdsText } from '@gcds-core/components-react';
import DemoNotices from '../components/DemoNotices.jsx';
import PageIntro from '../components/PageIntro.jsx';
import { useDemoNavigate } from '../hooks/useDemoRoute.js';

export default function ConfirmationPage() {
  const navigate = useDemoNavigate();

  return (
    <div className="d-grid gap-600">
      <PageIntro title="Sample journey complete" />
      <DemoNotices />
      <GcdsNotice
        noticeRole="success"
        noticeTitle="Simulated confirmation"
        noticeTitleTag="h2"
      >
        <GcdsText>
          No application or boundary information was submitted and no record was created. Only
          standard OpenStreetMap tile requests were made to display the map.
        </GcdsText>
      </GcdsNotice>
      <GcdsText>Example reference: DEMO-0001. This value is fictional.</GcdsText>
      <div className="d-grid gap-300">
        <GcdsButton type="button" buttonRole="primary" onGcdsClick={() => navigate('/portal')}>
          Return to demo portal
        </GcdsButton>
      </div>
    </div>
  );
}
