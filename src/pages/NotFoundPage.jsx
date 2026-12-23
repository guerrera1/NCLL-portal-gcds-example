import { GcdsButton, GcdsText } from '@gcds-core/components-react';
import DemoNotices from '../components/DemoNotices.jsx';
import PageIntro from '../components/PageIntro.jsx';
import { useDemoNavigate } from '../hooks/useDemoRoute.js';

export default function NotFoundPage() {
  const navigate = useDemoNavigate();

  return (
    <div className="d-grid gap-600">
      <PageIntro title="Page not found" />
      <DemoNotices />
      <GcdsText>This route is not part of the demo.</GcdsText>
      <GcdsButton type="button" buttonRole="primary" onGcdsClick={() => navigate('/')}>
        Return to the demo entry
      </GcdsButton>
    </div>
  );
}
