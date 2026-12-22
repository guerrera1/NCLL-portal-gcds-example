import { GcdsInput, GcdsSelect } from '@gcds-core/components-react';
import { useNavigate } from 'react-router-dom';
import ApplicationStepLayout from '../components/ApplicationStepLayout.jsx';
import DemoForm from '../components/DemoForm.jsx';
import { useDemoApplication } from '../context/DemoApplicationContext.jsx';

export default function TechnicalPage() {
  const { application, updateApplication } = useDemoApplication();
  const navigate = useNavigate();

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
          label="Bandwidth (example value)"
          hint="Use fictional text; no permitted value or unit is implied."
          value={application.bandwidth}
          required
          validateOn="submit"
          onGcdsInput={(event) => updateApplication('bandwidth', event.detail)}
        />
        <GcdsSelect
          selectId="frequency-preference"
          name="frequencyPreference"
          label="Frequency assignment preference (sample)"
          hint="Placeholder preferences only."
          defaultValue="Choose an example"
          value={application.frequencyPreference}
          required
          validateOn="submit"
          onGcdsChange={(event) => updateApplication('frequencyPreference', event.detail)}
        >
          <option value="example-preference-a">Example preference A</option>
          <option value="example-preference-b">Example preference B</option>
        </GcdsSelect>
        <GcdsSelect
          selectId="operating-environment"
          name="operatingEnvironment"
          label="Operating environment (sample)"
          hint="These options are illustrative, not eligibility rules."
          defaultValue="Choose an example"
          value={application.operatingEnvironment}
          required
          validateOn="submit"
          onGcdsChange={(event) => updateApplication('operatingEnvironment', event.detail)}
        >
          <option value="example-indoor">Indoor demonstration</option>
          <option value="example-outdoor">Outdoor demonstration</option>
        </GcdsSelect>
        <GcdsInput
          inputId="power"
          name="power"
          label="Power (example value)"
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
