import {
  GcdsCard,
  GcdsContainer,
  GcdsGrid,
  GcdsHeading,
} from '@gcds-core/components-react';
import { useHref } from 'react-router-dom';

export default function PortalPage() {
  const applicationHref = useHref('/applications/new/frequency');

  return (
    <div className="page-stack d-grid gap-600">
      <div className="page-heading">
        <p className="eyebrow">Sample account · demonstration</p>
        <GcdsHeading tag="h1">Your portal</GcdsHeading>
        <p>Welcome, Alex Sample. This dashboard uses fictional sample content.</p>
      </div>

      <GcdsCard
        href={applicationHref}
        cardTitle="Start a new application"
        cardTitleTag="h2"
        description="Choose a placeholder frequency band, then explore a five-part sample flow. Nothing is submitted."
        badge="Demo"
      />

      <section className="page-stack" aria-labelledby="portal-categories-heading">
        <GcdsHeading tag="h2" id="portal-categories-heading">Your portal sections</GcdsHeading>
        <GcdsGrid columns="1fr" columnsTablet="1fr 1fr" columnsDesktop="1fr 1fr 1fr 1fr" gap="400">
          <GcdsCard href="#applications" cardTitle="Applications" cardTitleTag="h3" description="1 demo draft" />
          <GcdsCard href="#licences" cardTitle="Licences" cardTitleTag="h3" description="0 sample records" />
          <GcdsCard href="#payments" cardTitle="Payments" cardTitleTag="h3" description="0 sample records" />
          <GcdsCard href="#compliance" cardTitle="Compliance" cardTitleTag="h3" description="0 sample items" />
        </GcdsGrid>
      </section>

      <GcdsGrid columns="1fr" columnsTablet="1fr 1fr" gap="600">
        <GcdsContainer id="applications" border padding="600">
          <GcdsHeading tag="h2">Applications</GcdsHeading>
          <p className="status-label">1 demo draft</p>
          <p>This sample draft is not an official application or record.</p>
          <a href={applicationHref}>Continue the sample flow</a>
        </GcdsContainer>
        <GcdsContainer id="licences" border padding="600">
          <GcdsHeading tag="h2">Licences</GcdsHeading>
          <p className="status-label">0 sample records</p>
          <p>No real licence data is displayed in this prototype.</p>
        </GcdsContainer>
        <GcdsContainer id="payments" border padding="600">
          <GcdsHeading tag="h2">Payments</GcdsHeading>
          <p className="status-label">0 sample records</p>
          <p>No payment details or payment actions are connected.</p>
        </GcdsContainer>
        <GcdsContainer id="compliance" border padding="600">
          <GcdsHeading tag="h2">Compliance</GcdsHeading>
          <p className="status-label">0 sample items</p>
          <p>No compliance records or service checks are connected.</p>
        </GcdsContainer>
      </GcdsGrid>

      <section className="page-stack d-grid gap-600">
        <GcdsHeading tag="h2">Before you continue</GcdsHeading>
        <p>
          The sample categories, questions, technical values, geographic description, and
          confirmation reference are fictional placeholders. They do not describe eligibility
          or official program requirements.
        </p>
      </section>
    </div>
  );
}
