import { GcdsHeading, GcdsStepper } from '@gcds-core/components-react';

export default function ApplicationStepLayout({ currentStep, title, children }) {
  return (
    <section className="page-stack d-grid gap-600">
      <div>
        <GcdsHeading tag="h1">New sample application</GcdsHeading>
        <p className="intro-copy">
          Illustrative steps only. The fields and required markers below are not verified
          official requirements.
        </p>
      </div>
      <GcdsStepper currentStep={currentStep} totalSteps={5} tag="h2">
        {title}
      </GcdsStepper>
      {children}
    </section>
  );
}
