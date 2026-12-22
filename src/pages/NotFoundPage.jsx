import { GcdsButton, GcdsHeading } from '@gcds-core/components-react';
import { useNavigate } from 'react-router-dom';

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <section className="page-stack d-grid gap-600">
      <GcdsHeading tag="h1">Page not found</GcdsHeading>
      <p>This route is not part of the demo.</p>
      <GcdsButton type="button" onGcdsClick={() => navigate('/')}>
        Return to the demo entry
      </GcdsButton>
    </section>
  );
}
