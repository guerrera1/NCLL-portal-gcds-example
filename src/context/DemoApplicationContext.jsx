import { createContext, useContext, useState } from 'react';

const DemoApplicationContext = createContext(null);

const initialApplication = {
  frequencyBand: '',
  reference: 'DEMO-REF-01',
  effectiveDate: '2030-01-15',
  licenceTerm: 'Example term A',
  applicantName: 'Alex Sample',
  organization: 'Example Research Co-operative',
  email: 'alex.sample@example.invalid',
  bandwidth: 'Example bandwidth',
  frequencyPreference: 'example-preference-a',
  operatingEnvironment: 'example-indoor',
  power: 'Example power value',
  licenceAreaCoordinates: [
    { lat: '', lng: '' },
    { lat: '', lng: '' },
    { lat: '', lng: '' },
  ],
};

export function DemoApplicationProvider({ children }) {
  const [application, setApplication] = useState(initialApplication);

  function updateApplication(field, value) {
    setApplication((current) => ({ ...current, [field]: value }));
  }

  return (
    <DemoApplicationContext.Provider value={{ application, updateApplication }}>
      {children}
    </DemoApplicationContext.Provider>
  );
}

export function useDemoApplication() {
  const context = useContext(DemoApplicationContext);

  if (!context) {
    throw new Error('useDemoApplication must be used within DemoApplicationProvider.');
  }

  return context;
}
