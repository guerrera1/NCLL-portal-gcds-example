import {
  GcdsContainer,
  GcdsFooter,
  GcdsHeader,
  GcdsNavLink,
  GcdsNotice,
  GcdsTopNav,
} from '@gcds-core/components-react';
import { useEffect } from 'react';
import { useHref, useLocation } from 'react-router-dom';

const footerLinks = {
  'Privacy notice': 'https://www.canada.ca/en/transparency/privacy.html',
  'Terms and conditions': 'https://www.canada.ca/en/transparency/terms.html',
};

export default function DemoLayout({ children }) {
  const location = useLocation();
  const homeHref = useHref('/');
  const portalHref = useHref('/portal');
  const applicationHref = useHref('/applications/new/frequency');
  const currentHref = useHref(location.pathname);
  const isFrench = new URLSearchParams(location.search).get('lang') === 'fr';
  const otherLanguage = isFrench ? 'en' : 'fr';
  const languageHref = `${currentHref}?lang=${otherLanguage}`;

  useEffect(() => {
    document.getElementById('main-content')?.focus();
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      <GcdsHeader
        langHref={languageHref}
        skipToHref="#main-content"
      >
        <GcdsTopNav label="NCLL Portal navigation" alignment="end" slot="menu">
          <GcdsNavLink href={homeHref} slot="home">NCLL Portal</GcdsNavLink>
          <GcdsNavLink href={portalHref}>Demo dashboard</GcdsNavLink>
          <GcdsNavLink href={applicationHref}>Sample application</GcdsNavLink>
        </GcdsTopNav>
      </GcdsHeader>

      <div lang="en">
        <GcdsContainer layout="page">
          <div className="notice-stack d-grid gap-300">
            <GcdsNotice noticeRole="warning" noticeTitle="Demonstration only" noticeTitleTag="h2">
              This is a simulated design concept, not an official service. Do not enter credentials
              or real personal, business, or licence information. Nothing is submitted or saved.
            </GcdsNotice>
            {isFrench && (
              <GcdsNotice noticeRole="info" noticeTitle="French translation incomplete" noticeTitleTag="h2">
                This demo is still shown in English. French content has not been translated.
              </GcdsNotice>
            )}
          </div>

          <main id="main-content" className="page-main" tabIndex="-1">
            {children}
          </main>
        </GcdsContainer>

        <GcdsFooter display="compact" subLinks={footerLinks} />
      </div>
    </>
  );
}
