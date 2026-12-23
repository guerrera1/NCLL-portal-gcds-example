import { GcdsStepper } from '@gcds-core/components-react';
import DemoNotices from './DemoNotices.jsx';
import PageIntro from './PageIntro.jsx';

export default function ApplicationStepLayout({ currentStep, title, children }) {
  return (
    <div className="d-grid gap-600">
      <PageIntro
        title="New sample application"
        description="This five-step flow is illustrative. Its fields are not verified official requirements."
      />
      <DemoNotices />
      <GcdsStepper currentStep={currentStep} totalSteps={5} tag="h2">
        {title}
      </GcdsStepper>
      {children}
    </div>
  );
}
