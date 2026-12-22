import {
  GcdsButton,
  GcdsContainer,
  GcdsHeading,
  GcdsNotice,
} from '@gcds-core/components-react';
import { useNavigate } from 'react-router-dom';
import ApplicationStepLayout from '../components/ApplicationStepLayout.jsx';
import CanadaBoundaryMap from '../components/CanadaBoundaryMap.jsx';
import { useDemoApplication } from '../context/DemoApplicationContext.jsx';
import { formatCoordinate, getValidCoordinates } from '../utils/licenceArea.js';

const requestTypes = {
  'example-band-a': 'Example band A',
  'example-band-b': 'Example band B',
};

const preferences = {
  'example-preference-a': 'Example preference A',
  'example-preference-b': 'Example preference B',
};

const environments = {
  'example-indoor': 'Indoor demonstration',
  'example-outdoor': 'Outdoor demonstration',
};

export default function ReviewPage() {
  const { application } = useDemoApplication();
  const navigate = useNavigate();
  const areaCoordinates = application.licenceAreaCoordinates || [];
  const validAreaCoordinates = getValidCoordinates(areaCoordinates);

  return (
    <ApplicationStepLayout currentStep={5} title="Review application">
      <section className="page-stack d-grid gap-600" aria-labelledby="frequency-summary-heading">
        <GcdsHeading tag="h2" id="frequency-summary-heading">Frequency band</GcdsHeading>
        <dl className="summary-list">
          <div>
            <dt>Selected example</dt>
            <dd>{requestTypes[application.frequencyBand] || 'Not selected'}</dd>
          </div>
        </dl>
        <GcdsButton type="button" buttonRole="secondary" onGcdsClick={() => navigate('/applications/new/frequency')}>
          Edit frequency band
        </GcdsButton>
      </section>

      <GcdsContainer border padding="600">
        <GcdsHeading tag="h2">General information</GcdsHeading>
        <dl className="summary-list">
          <div><dt>Reference</dt><dd>{application.reference || 'Not provided'}</dd></div>
          <div><dt>Preferred effective date</dt><dd>{application.effectiveDate || 'Not provided'}</dd></div>
          <div><dt>Licence term</dt><dd>{application.licenceTerm || 'Not provided'}</dd></div>
        </dl>
        <GcdsButton type="button" buttonRole="secondary" onGcdsClick={() => navigate('/applications/new/general')}>
          Edit general information
        </GcdsButton>
      </GcdsContainer>

      <GcdsContainer border padding="600">
        <GcdsHeading tag="h2">Contact information</GcdsHeading>
        <dl className="summary-list">
          <div><dt>Applicant</dt><dd>{application.applicantName || 'Not provided'}</dd></div>
          <div><dt>Organization</dt><dd>{application.organization || 'Not provided'}</dd></div>
          <div><dt>Contact email</dt><dd>{application.email || 'Not provided'}</dd></div>
        </dl>
        <GcdsButton type="button" buttonRole="secondary" onGcdsClick={() => navigate('/applications/new/contact')}>
          Edit contact information
        </GcdsButton>
      </GcdsContainer>

      <GcdsContainer border padding="600">
        <GcdsHeading tag="h2">Technical details</GcdsHeading>
        <dl className="summary-list">
          <div><dt>Bandwidth</dt><dd>{application.bandwidth || 'Not provided'}</dd></div>
          <div><dt>Frequency assignment preference</dt><dd>{preferences[application.frequencyPreference] || 'Not provided'}</dd></div>
          <div><dt>Operating environment</dt><dd>{environments[application.operatingEnvironment] || 'Not provided'}</dd></div>
          <div><dt>Power</dt><dd>{application.power || 'Not provided'}</dd></div>
        </dl>
        <GcdsButton type="button" buttonRole="secondary" onGcdsClick={() => navigate('/applications/new/technical')}>
          Edit technical details
        </GcdsButton>
      </GcdsContainer>

      <GcdsContainer border padding="600">
        <GcdsHeading tag="h2">Licence area</GcdsHeading>
        <p>
          {validAreaCoordinates.length} complete coordinate
          {validAreaCoordinates.length === 1 ? '' : 's'} in the sample boundary.
        </p>
        {validAreaCoordinates.length > 0 && (
          <CanadaBoundaryMap
            coordinates={areaCoordinates}
            drawingEnabled={false}
            className="boundary-map--review"
            descriptionId="review-boundary-map-description"
          />
        )}
        <p id="review-boundary-map-description">
          Boundary preview. The coordinate list below preserves the entered vertex order.
        </p>
        {validAreaCoordinates.length > 0 ? (
          <ol className="boundary-review-coordinates" aria-label="Boundary coordinates in vertex order">
            {validAreaCoordinates.map((point, index) => (
              <li key={`review-coordinate-${index}`}>
                Vertex {index + 1}: latitude {formatCoordinate(point.lat)}, longitude{' '}
                {formatCoordinate(point.lng)}
              </li>
            ))}
          </ol>
        ) : (
          <p>No boundary coordinates provided.</p>
        )}
        <GcdsButton type="button" buttonRole="secondary" onGcdsClick={() => navigate('/applications/new/area')}>
          Edit licence area
        </GcdsButton>
      </GcdsContainer>

      <GcdsNotice noticeRole="warning" noticeTitle="This will not submit an application" noticeTitleTag="h2">
        The next step only displays a simulated confirmation. Application and boundary data are
        not submitted; the map has only requested visible OpenStreetMap tiles.
      </GcdsNotice>

      <div className="form-actions d-flex flex-wrap align-items-center gap-300">
        <GcdsButton
          type="button"
          buttonRole="primary"
          onGcdsClick={() => navigate('/applications/new/confirmation')}
        >
          Finish demo flow
        </GcdsButton>
        <GcdsButton
          type="button"
          buttonRole="secondary"
          onGcdsClick={() => navigate('/applications/new/area')}
        >
          Back to licence area
        </GcdsButton>
      </div>
    </ApplicationStepLayout>
  );
}
