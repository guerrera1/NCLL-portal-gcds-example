import { GcdsInput } from '@gcds-core/components-react';
import ApplicationStepLayout from '../components/ApplicationStepLayout.jsx';
import DemoForm from '../components/DemoForm.jsx';
import { useDemoApplication } from '../context/DemoApplicationContext.jsx';
import { useDemoNavigate } from '../hooks/useDemoRoute.js';

export default function ContactPage() {
  const { application, updateApplication } = useDemoApplication();
  const navigate = useDemoNavigate();

  return (
    <ApplicationStepLayout currentStep={2} title="Contact information">
      <DemoForm
        onBack={() => navigate('/applications/new/general')}
        backLabel="Back to general information"
        onValid={() => navigate('/applications/new/technical')}
      >
        <GcdsInput
          inputId="applicant-name"
          name="applicantName"
          label="Applicant name"
          hint="Use fictional details only."
          value={application.applicantName}
          required
          validateOn="submit"
          onGcdsInput={(event) => updateApplication('applicantName', event.detail)}
        />
        <GcdsInput
          inputId="organization"
          name="organization"
          label="Organization (optional)"
          hint="Use an invented name for this walkthrough."
          value={application.organization}
          onGcdsInput={(event) => updateApplication('organization', event.detail)}
        />
        <GcdsInput
          inputId="contact-email"
          name="email"
          label="Contact email"
          type="email"
          hint="This fictional address is for demonstration only."
          value={application.email}
          required
          validateOn="submit"
          onGcdsInput={(event) => updateApplication('email', event.detail)}
        />
      </DemoForm>
    </ApplicationStepLayout>
  );
}
