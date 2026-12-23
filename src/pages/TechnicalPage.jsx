import { GcdsInput, GcdsRadios } from '@gcds-core/components-react';
import ApplicationStepLayout from '../components/ApplicationStepLayout.jsx';
import DemoForm from '../components/DemoForm.jsx';
import { useDemoApplication } from '../context/DemoApplicationContext.jsx';
import { useDemoNavigate } from '../hooks/useDemoRoute.js';

export default function TechnicalPage() {
  const { application, updateApplication } = useDemoApplication();
  const navigate = useDemoNavigate();

  return (
    <ApplicationStepLayout currentStep={3} title="Technical details">
      <DemoForm
        onBack={() => navigate('/applications/new/contact')}
        backLabel="Back to contact information"
        onValid={() => navigate('/applications/new/area')}
      >
        <GcdsInput
          inputId="bandwidth"
          name="bandwidth"
          label="Bandwidth example"
          hint="Illustrative value only. No permitted value or unit is implied."
          value={application.bandwidth}
          required
          validateOn="submit"
          onGcdsInput={(event) => updateApplication('bandwidth', event.detail)}
        />
        <GcdsRadios
          name="frequencyPreference"
          legend="Frequency assignment preference"
          hint="Choose an illustrative preference."
          options={[
            { id: 'preference-a', label: 'Example preference A', value: 'example-preference-a' },
            { id: 'preference-b', label: 'Example preference B', value: 'example-preference-b' },
          ]}
          value={application.frequencyPreference}
          required
          validateOn="submit"
          onGcdsChange={(event) => updateApplication('frequencyPreference', event.detail)}
        />
        <GcdsRadios
          name="operatingEnvironment"
          legend="Operating environment"
          hint="Choose an illustrative option."
          options={[
            { id: 'environment-indoor', label: 'Indoor demonstration', value: 'example-indoor' },
            { id: 'environment-outdoor', label: 'Outdoor demonstration', value: 'example-outdoor' },
          ]}
          value={application.operatingEnvironment}
          required
          validateOn="submit"
          onGcdsChange={(event) => updateApplication('operatingEnvironment', event.detail)}
        />
        <GcdsInput
          inputId="power"
          name="power"
          label="Power example"
          hint="Use fictional text; no threshold or permitted value is implied."
          value={application.power}
          required
          validateOn="submit"
          onGcdsInput={(event) => updateApplication('power', event.detail)}
        />
      </DemoForm>
    </ApplicationStepLayout>
  );
}
