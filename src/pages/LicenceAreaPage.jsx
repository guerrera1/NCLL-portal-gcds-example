import { useState } from 'react';
import { GcdsAlert, GcdsHeading, GcdsNotice } from '@gcds-core/components-react';
import { useNavigate } from 'react-router-dom';
import ApplicationStepLayout from '../components/ApplicationStepLayout.jsx';
import BoundaryCoordinateEditor from '../components/BoundaryCoordinateEditor.jsx';
import CanadaBoundaryMap from '../components/CanadaBoundaryMap.jsx';
import DemoForm from '../components/DemoForm.jsx';
import { useDemoApplication } from '../context/DemoApplicationContext.jsx';
import { isCompleteBoundary } from '../utils/licenceArea.js';

export default function LicenceAreaPage() {
  const { application, updateApplication } = useDemoApplication();
  const navigate = useNavigate();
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
      <p>
        Start with the map of Canada and zoom in to draw a sample boundary. You can also enter or
        edit the same vertices using the keyboard-accessible coordinate fields.
      </p>
      <GcdsNotice noticeRole="info" noticeTitle="Map and data use" noticeTitleTag="h2">
        The basemap requests standard OpenStreetMap tiles for the visible map area; tile indices
        identify that viewport. Polygon vertices and application fields are not sent. There is
        no geocoding, application submission, or record creation.
      </GcdsNotice>
      {areaError && (
        <GcdsAlert alertRole="danger" heading="Complete the sample boundary">
          Add at least three distinct, complete latitude and longitude pairs before continuing.
        </GcdsAlert>
      )}
      <DemoForm
        onBack={() => navigate('/applications/new/technical')}
        backLabel="Back to technical details"
        onValid={continueToReview}
      >
        <div className="boundary-entry d-grid gap-500">
          <div>
            <GcdsHeading tag="h2">Draw an illustrative boundary</GcdsHeading>
            <p id="boundary-map-instructions">
              Use the map controls or keyboard plus/minus keys to zoom. Click or tap to add a
              vertex; the outline appears after three points. Use the coordinate fields below if
              map tiles are unavailable or drawing is not accessible to you.
            </p>
          </div>
          <CanadaBoundaryMap
            coordinates={coordinates}
            onCoordinatesChange={updateCoordinates}
            descriptionId="boundary-map-instructions"
          />
          <BoundaryCoordinateEditor coordinates={coordinates} onChange={updateCoordinates} />
          <p>
            <a href="https://www.openstreetmap.org/fixthemap">
              Report a map issue on OpenStreetMap
            </a>
          </p>
        </div>
      </DemoForm>
    </ApplicationStepLayout>
  );
}
