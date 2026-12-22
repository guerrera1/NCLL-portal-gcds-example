import { GcdsDateInput, GcdsInput } from '@gcds-core/components-react';
import { useNavigate } from 'react-router-dom';
import ApplicationStepLayout from '../components/ApplicationStepLayout.jsx';
import DemoForm from '../components/DemoForm.jsx';
import { useDemoApplication } from '../context/DemoApplicationContext.jsx';

export default function GeneralPage() {
  const { application, updateApplication } = useDemoApplication();
  const navigate = useNavigate();

  return (
    <ApplicationStepLayout currentStep={1} title="General information">
      <DemoForm
        onBack={() => navigate('/applications/new/frequency')}
        backLabel="Back to frequency band"
        onValid={() => navigate('/applications/new/contact')}
      >
        <GcdsInput
          inputId="reference"
          name="reference"
          label="Reference (optional)"
          hint="An invented note to help organize this demo."
          value={application.reference}
          onGcdsInput={(event) => updateApplication('reference', event.detail)}
        />
        <GcdsDateInput
          name="effectiveDate"
          legend="Preferred effective date (optional)"
          format="full"
          hint="This example date has no effect on a real service."
          value={application.effectiveDate}
          onGcdsInput={(event) => updateApplication('effectiveDate', event.detail)}
        />
        <GcdsInput
          inputId="licence-term"
          name="licenceTerm"
          label="Licence term (illustrative)"
          hint="Use an invented term label; no duration or business rule is implied."
          value={application.licenceTerm}
          onGcdsInput={(event) => updateApplication('licenceTerm', event.detail)}
        />
      </DemoForm>
    </ApplicationStepLayout>
  );
}
