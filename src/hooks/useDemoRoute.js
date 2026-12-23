import { useLocation, useNavigate, useHref } from 'react-router-dom';

function isFrenchRoute(search) {
  return new URLSearchParams(search).get('lang') === 'fr';
}

export function useDemoHref(path, language) {
  const location = useLocation();
  const href = useHref(path);
  const targetLanguage = language || (isFrenchRoute(location.search) ? 'fr' : 'en');

  return targetLanguage === 'fr' ? `${href}?lang=fr` : href;
}

export function useDemoNavigate() {
  const location = useLocation();
  const navigate = useNavigate();
  const isFrench = isFrenchRoute(location.search);

  return (path, options) => {
    navigate(`${path}${isFrench ? '?lang=fr' : ''}`, options);
  };
}
