import { useState } from 'react';
import {
  GcdsAlert,
  GcdsLink,
  GcdsNotice,
  GcdsText,
} from '@gcds-core/components-react';
import ApplicationStepLayout from '../components/ApplicationStepLayout.jsx';
import BoundaryCoordinateEditor from '../components/BoundaryCoordinateEditor.jsx';
import CanadaBoundaryMap from '../components/CanadaBoundaryMap.jsx';
import DemoForm from '../components/DemoForm.jsx';
import { useDemoApplication } from '../context/DemoApplicationContext.jsx';
import { useDemoNavigate } from '../hooks/useDemoRoute.js';
import { isCompleteBoundary } from '../utils/licenceArea.js';

export default function LicenceAreaPage() {
  const { application, updateApplication } = useDemoApplication();
  const navigate = useDemoNavigate();
  const [areaError, setAreaError] = useState(false);
  const coordinates = application.licenceAreaCoordinates || [];

  function updateCoordinates(nextCoordinates) {
    updateApplication('licenceAreaCoordinates', nextCoordinates);
    setAreaError(false);
  }

  function continueToReview() {
    if (!isCompleteBoundary(coordinates)) {
      setAreaError(true);
      document.getElementById('boundary-coordinate-editor')?.focus();
      return;
    }

    setAreaError(false);
    navigate('/applications/new/review');
  }

  return (
    <ApplicationStepLayout currentStep={4} title="Licence area">
      <GcdsText>
        Start with the map of Canada and zoom in to draw a sample boundary. The coordinate fields
        below provide a keyboard-accessible alternative.
      </GcdsText>
      <GcdsNotice noticeRole="info" noticeTitle="Map and data use" noticeTitleTag="h3">
        <GcdsText>
          The map requests standard OpenStreetMap tiles for the visible area. Tile requests reveal
          the map viewport. Application values and boundary points are not sent to a service.
        </GcdsText>
      </GcdsNotice>
      <DemoForm
        onBack={() => navigate('/applications/new/technical')}
        backLabel="Back to technical details"
        onValid={continueToReview}
      >
        {areaError && (
          <GcdsAlert alertRole="warning" heading="Check the boundary">
            <GcdsText>
              Enter at least three complete, distinct coordinates to continue.
            </GcdsText>
          </GcdsAlert>
        )}
        <section className="d-grid gap-300">
          <GcdsText id="boundary-map-instructions">
              Use the map controls or keyboard plus/minus keys to zoom. Click or tap to add a
              vertex. The outline appears after three points. Use the coordinate fields if tiles
              are unavailable or map drawing is not accessible to you.
          </GcdsText>
          <CanadaBoundaryMap
            coordinates={coordinates}
            onCoordinatesChange={updateCoordinates}
            descriptionId="boundary-map-instructions"
          />
          <BoundaryCoordinateEditor coordinates={coordinates} onChange={updateCoordinates} />
          <GcdsText>
            <GcdsLink href="https://www.openstreetmap.org/fixthemap">
              Report a map issue on OpenStreetMap
            </GcdsLink>
          </GcdsText>
        </section>
      </DemoForm>
    </ApplicationStepLayout>
  );
}
