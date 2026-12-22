import {
  GcdsButton,
  GcdsHeading,
  GcdsNotice,
} from '@gcds-core/components-react';
import { useNavigate } from 'react-router-dom';

export default function ConfirmationPage() {
  const navigate = useNavigate();

  return (
    <section className="page-stack d-grid gap-600">
      <p className="eyebrow">Demonstration complete</p>
      <GcdsHeading tag="h1">Your sample journey is complete</GcdsHeading>
      <GcdsNotice noticeRole="success" noticeTitle="Simulated confirmation" noticeTitleTag="h2">
        This is a visual example only. No application or boundary data was submitted and no
        record was created. The map used ordinary OpenStreetMap tile requests for display.
      </GcdsNotice>
      <div className="confirmation-reference">
        <span>Example reference</span>
        <strong>DEMO-0001</strong>
        <small>Fictional reference for this prototype</small>
      </div>
      <div className="form-actions d-flex flex-wrap align-items-center gap-300">
        <GcdsButton
          type="button"
          buttonRole="primary"
          onGcdsClick={() => navigate('/portal')}
        >
          Return to demo portal
        </GcdsButton>
        <GcdsButton
          type="button"
          buttonRole="secondary"
          onGcdsClick={() => navigate('/')}
        >
          Back to the public entry
        </GcdsButton>
      </div>
    </section>
  );
}
