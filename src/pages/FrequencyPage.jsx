import { GcdsHeading, GcdsSelect } from '@gcds-core/components-react';
import { useNavigate } from 'react-router-dom';
import DemoForm from '../components/DemoForm.jsx';
import { useDemoApplication } from '../context/DemoApplicationContext.jsx';

export default function FrequencyPage() {
  const { application, updateApplication } = useDemoApplication();
  const navigate = useNavigate();

  return (
    <section className="page-stack d-grid gap-600">
      <div>
        <GcdsHeading tag="h1">Choose a frequency band</GcdsHeading>
        <p>
          Select an invented option to continue through the sample flow. These labels do not
          represent permitted bands, availability, or licensing advice.
        </p>
      </div>
      <DemoForm
        onBack={() => navigate('/portal')}
        onValid={() => navigate('/applications/new/general')}
      >
        <GcdsSelect
          selectId="frequency-band"
          name="frequencyBand"
          label="Sample frequency band"
          hint="Placeholder choices for this prototype only."
          defaultValue="Choose an example"
          value={application.frequencyBand}
          required
          validateOn="submit"
          onGcdsChange={(event) => updateApplication('frequencyBand', event.detail)}
        >
          <option value="example-band-a">Example band A</option>
          <option value="example-band-b">Example band B</option>
        </GcdsSelect>
      </DemoForm>
    </section>
  );
}
