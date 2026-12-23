import {
  GcdsContainer,
  GcdsDateModified,
  GcdsFooter,
  GcdsHeader,
  GcdsNavLink,
  GcdsTopNav,
} from '@gcds-core/components-react';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useDemoHref, useDemoNavigate } from '../hooks/useDemoRoute.js';

const footerSubLinks = {
  'Privacy notice': 'https://www.canada.ca/en/transparency/privacy.html',
  'Terms and conditions': 'https://www.canada.ca/en/transparency/terms.html',
};

export default function DemoLayout({ children }) {
  const location = useLocation();
  const isFrench = new URLSearchParams(location.search).get('lang') === 'fr';
  const otherLanguage = isFrench ? 'en' : 'fr';
  const homeHref = useDemoHref('/');
  const portalHref = useDemoHref('/portal');
  const applicationHref = useDemoHref('/applications/new/frequency');
  const languageHref = useDemoHref(location.pathname, otherLanguage);
  const navigate = useDemoNavigate();
  const footerContextualLinks = { 'Demo entry': homeHref };

  useEffect(() => {
    document.documentElement.lang = isFrench ? 'fr' : 'en';
    document.documentElement.dir = 'ltr';
  }, [isFrench]);

  useEffect(() => {
    document.getElementById('main-content')?.focus();
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div id="app-shell">
      <GcdsHeader
        lang={isFrench ? 'fr' : 'en'}
        langHref={languageHref}
        skipToHref="#main-content"
      >
        <GcdsTopNav label="NCLL Portal navigation" alignment="end" lang="en" slot="menu">
          <GcdsNavLink
            href={homeHref}
            slot="home"
            current={location.pathname === '/'}
            onGcdsClick={(event) => {
              event.preventDefault();
              navigate('/');
            }}
          >
            NCLL Portal
          </GcdsNavLink>
          <GcdsNavLink
            href={portalHref}
            current={location.pathname === '/portal'}
            onGcdsClick={(event) => {
              event.preventDefault();
              navigate('/portal');
            }}
          >
            Demo dashboard
          </GcdsNavLink>
          <GcdsNavLink
            href={applicationHref}
            current={location.pathname.startsWith('/applications/new/')}
            onGcdsClick={(event) => {
              event.preventDefault();
              navigate('/applications/new/frequency');
            }}
          >
            Sample application
          </GcdsNavLink>
        </GcdsTopNav>
      </GcdsHeader>

      <GcdsContainer id="main-content" layout="page" tag="main" lang="en" tabIndex={-1}>
        <div className="page-main d-grid gap-600">
            {children}
        </div>
        <GcdsDateModified type="version">0.1.0</GcdsDateModified>
      </GcdsContainer>

      <GcdsFooter
        display="compact"
        contextualHeading="NCLL Portal demonstration"
        contextualLinks={footerContextualLinks}
        lang="en"
        subLinks={footerSubLinks}
      />
    </div>
  );
}
