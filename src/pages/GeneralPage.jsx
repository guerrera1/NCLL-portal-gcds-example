import { GcdsDateInput, GcdsInput, GcdsRadios } from '@gcds-core/components-react';
import ApplicationStepLayout from '../components/ApplicationStepLayout.jsx';
import DemoForm from '../components/DemoForm.jsx';
import { useDemoApplication } from '../context/DemoApplicationContext.jsx';
import { useDemoNavigate } from '../hooks/useDemoRoute.js';

export default function GeneralPage() {
  const { application, updateApplication } = useDemoApplication();
  const navigate = useDemoNavigate();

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
          label="Reference"
          hint="Optional. Use an invented note for this demo."
          value={application.reference}
          onGcdsInput={(event) => updateApplication('reference', event.detail)}
        />
        <GcdsDateInput
          name="effectiveDate"
          legend="Preferred effective date"
          format="iso"
          hint="Optional. Enter the date as year, month, day."
          value={application.effectiveDate}
          onGcdsInput={(event) => updateApplication('effectiveDate', event.detail)}
        />
        <GcdsRadios
          name="licenceTerm"
          legend="Licence term example"
          hint="These placeholder choices do not state a service rule."
          options={[
            { id: 'term-a', label: 'Example term A', value: 'example-term-a' },
            { id: 'term-b', label: 'Example term B', value: 'example-term-b' },
          ]}
          value={application.licenceTerm}
          required
          validateOn="submit"
          onGcdsChange={(event) => updateApplication('licenceTerm', event.detail)}
        />
      </DemoForm>
    </ApplicationStepLayout>
  );
}
