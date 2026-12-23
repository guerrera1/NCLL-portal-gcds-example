import { GcdsRadios } from '@gcds-core/components-react';
import { useDemoNavigate } from '../hooks/useDemoRoute.js';
import DemoNotices from '../components/DemoNotices.jsx';
import DemoForm from '../components/DemoForm.jsx';
import PageIntro from '../components/PageIntro.jsx';
import { useDemoApplication } from '../context/DemoApplicationContext.jsx';

export default function FrequencyPage() {
  const { application, updateApplication } = useDemoApplication();
  const navigate = useDemoNavigate();

  return (
    <div className="d-grid gap-600">
      <PageIntro
        title="Choose a frequency band"
        description="Choose an illustrative option. These labels do not indicate availability, permitted use, or licensing advice."
      />
      <DemoNotices />
      <DemoForm
        onBack={() => navigate('/portal')}
        onValid={() => navigate('/applications/new/general')}
        backLabel="Back to the portal"
      >
        <GcdsRadios
          name="frequencyBand"
          legend="Sample frequency band"
          hint="Select one illustrative option."
          options={[
            { id: 'band-3900', label: '3900 MHz', value: '3900-mhz' },
            { id: 'band-28ghz', label: '28 GHz', value: '28-ghz' },
          ]}
          value={application.frequencyBand}
          required
          validateOn="submit"
          onGcdsChange={(event) => updateApplication('frequencyBand', event.detail)}
        />
      </DemoForm>
    </div>
  );
}
