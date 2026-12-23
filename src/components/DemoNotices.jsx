import { GcdsNotice, GcdsText } from '@gcds-core/components-react';
import { useLocation } from 'react-router-dom';

export default function DemoNotices() {
  const { search } = useLocation();
  const isFrench = new URLSearchParams(search).get('lang') === 'fr';

  return (
    <div className="d-grid gap-300">
      <GcdsNotice noticeRole="warning" noticeTitle="Demonstration only" noticeTitleTag="h2">
        <GcdsText>
          This is a simulated design concept, not an official service. Do not enter credentials or
          real personal, business, or licence information. Nothing is submitted or saved.
        </GcdsText>
      </GcdsNotice>
      {isFrench && (
        <GcdsNotice
          noticeRole="info"
          noticeTitle="French translation incomplete"
          noticeTitleTag="h2"
        >
          <GcdsText>
            This page is still shown in English. French content has not been translated.
          </GcdsText>
        </GcdsNotice>
      )}
    </div>
  );
}
