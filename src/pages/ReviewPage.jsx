import {
  GcdsButton,
  GcdsHeading,
  GcdsLink,
  GcdsNotice,
  GcdsText,
} from '@gcds-core/components-react';
import ApplicationStepLayout from '../components/ApplicationStepLayout.jsx';
import CanadaBoundaryMap from '../components/CanadaBoundaryMap.jsx';
import { useDemoApplication } from '../context/DemoApplicationContext.jsx';
import { useDemoNavigate } from '../hooks/useDemoRoute.js';
import { formatCoordinate, getValidCoordinates } from '../utils/licenceArea.js';

const frequencyBands = {
  '3900-mhz': '3900 MHz (illustrative)',
  '28-ghz': '28 GHz (illustrative)',
};

const licenceTerms = {
  'example-term-a': 'Example term A',
  'example-term-b': 'Example term B',
};

const preferences = {
  'example-preference-a': 'Example preference A',
  'example-preference-b': 'Example preference B',
};

const environments = {
  'example-indoor': 'Indoor demonstration',
  'example-outdoor': 'Outdoor demonstration',
};

function SummaryList({ entries }) {
  return (
    <dl className="d-grid gap-300">
      {entries.map(([label, value]) => (
        <div key={label}>
          <dt><strong>{label}</strong></dt>
          <dd><GcdsText>{value || 'Not provided'}</GcdsText></dd>
        </div>
      ))}
    </dl>
  );
}

export default function ReviewPage() {
  const { application } = useDemoApplication();
  const navigate = useDemoNavigate();
  const areaCoordinates = application.licenceAreaCoordinates || [];
  const validAreaCoordinates = getValidCoordinates(areaCoordinates);

  return (
    <ApplicationStepLayout currentStep={5} title="Review application">
      <nav aria-label="On this page" className="d-grid gap-300">
        <GcdsHeading tag="h2">On this page</GcdsHeading>
        <ul className="list-disc mb-300">
          <li><GcdsLink href="#frequency">Frequency band</GcdsLink></li>
          <li><GcdsLink href="#general">General information</GcdsLink></li>
          <li><GcdsLink href="#contact">Contact information</GcdsLink></li>
          <li><GcdsLink href="#technical">Technical details</GcdsLink></li>
          <li><GcdsLink href="#area">Licence area</GcdsLink></li>
        </ul>
      </nav>

      <section id="frequency" className="d-grid gap-300">
        <GcdsHeading tag="h2">Frequency band</GcdsHeading>
        <SummaryList entries={[
          ['Selected example', frequencyBands[application.frequencyBand]],
        ]} />
        <GcdsButton
          type="button"
          buttonRole="secondary"
          onGcdsClick={() => navigate('/applications/new/frequency')}
        >
          Edit frequency band
        </GcdsButton>
      </section>

      <section id="general" className="d-grid gap-300">
        <GcdsHeading tag="h2">General information</GcdsHeading>
        <SummaryList entries={[
          ['Reference', application.reference],
          ['Preferred effective date', application.effectiveDate],
          ['Licence term example', licenceTerms[application.licenceTerm]],
        ]} />
        <GcdsButton
          type="button"
          buttonRole="secondary"
          onGcdsClick={() => navigate('/applications/new/general')}
        >
          Edit general information
        </GcdsButton>
      </section>

      <section id="contact" className="d-grid gap-300">
        <GcdsHeading tag="h2">Contact information</GcdsHeading>
        <SummaryList entries={[
          ['Applicant', application.applicantName],
          ['Organization', application.organization],
          ['Contact email', application.email],
        ]} />
        <GcdsButton
          type="button"
          buttonRole="secondary"
          onGcdsClick={() => navigate('/applications/new/contact')}
        >
          Edit contact information
        </GcdsButton>
      </section>

      <section id="technical" className="d-grid gap-300">
        <GcdsHeading tag="h2">Technical details</GcdsHeading>
        <SummaryList entries={[
          ['Bandwidth example', application.bandwidth],
          ['Frequency assignment preference', preferences[application.frequencyPreference]],
          ['Operating environment', environments[application.operatingEnvironment]],
          ['Power example', application.power],
        ]} />
        <GcdsButton
          type="button"
          buttonRole="secondary"
          onGcdsClick={() => navigate('/applications/new/technical')}
        >
          Edit technical details
        </GcdsButton>
      </section>

      <section id="area" className="d-grid gap-300">
        <GcdsHeading tag="h2">Licence area</GcdsHeading>
        <GcdsText>
          {validAreaCoordinates.length} complete coordinate pairs in the sample boundary.
        </GcdsText>
        {validAreaCoordinates.length > 0 && (
          <CanadaBoundaryMap
            coordinates={areaCoordinates}
            drawingEnabled={false}
            className="boundary-map--review"
            descriptionId="review-boundary-map-description"
          />
        )}
        <GcdsText id="review-boundary-map-description">
          Boundary preview. The coordinate list preserves vertex order.
        </GcdsText>
        {validAreaCoordinates.length > 0 ? (
          <ol className="list-decimal mb-300" aria-label="Boundary coordinates in vertex order">
            {validAreaCoordinates.map((point, index) => (
              <li key={`review-coordinate-${index}`}>
                <GcdsText>
                  Vertex {index + 1}: latitude {formatCoordinate(point.lat)}, longitude{' '}
                  {formatCoordinate(point.lng)}
                </GcdsText>
              </li>
            ))}
          </ol>
        ) : (
          <GcdsText>No boundary coordinates have been entered.</GcdsText>
        )}
        <GcdsButton
          type="button"
          buttonRole="secondary"
          onGcdsClick={() => navigate('/applications/new/area')}
        >
          Edit licence area
        </GcdsButton>
      </section>

      <GcdsNotice
        noticeRole="warning"
        noticeTitle="Nothing will be submitted"
        noticeTitleTag="h2"
      >
        <GcdsText>
          The next step displays a simulated confirmation only. Application values and boundary
          points are not sent. The map requests visible OpenStreetMap tiles.
        </GcdsText>
      </GcdsNotice>

      <GcdsButton
        type="button"
        buttonRole="primary"
        onGcdsClick={() => navigate('/applications/new/confirmation')}
      >
        Show simulated confirmation
      </GcdsButton>
    </ApplicationStepLayout>
  );
}
