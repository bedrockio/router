import { useEffect, useLayoutEffect, useMemo, useState } from 'react';

import QueryParams from './QueryParams';
import { toAppPath } from './base';
import { RouterContext } from './context';
import { createNavigate } from './navigation';

/**
 * Browser router using history API.
 *
 * @typedef {Object} BrowserRouterProps
 * @property {React.ReactElement} children
 * @property {string} [base] - The path the app is served under, e.g. "/members".
 * @param {BrowserRouterProps} props
 */
export default function BrowserRouter(props) {
  const { base, children } = props;

  const navigate = useMemo(() => {
    return createNavigate(base);
  }, [base]);

  const [location, setLocation] = useState(getLocation);

  // Using layout effect here so that the router can be
  // ready for navigation when child routes are mounted.
  useLayoutEffect(() => {
    const updateLocation = () => {
      setLocation(getLocation);
    };

    window.addEventListener('popstate', updateLocation);
    window.addEventListener('pushstate', updateLocation);
    window.addEventListener('replacestate', updateLocation);

    return () => {
      window.removeEventListener('popstate', updateLocation);
      window.removeEventListener('pushstate', updateLocation);
      window.removeEventListener('replacestate', updateLocation);
    };
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  function getLocation() {
    return {
      ...window.location,
      pathname: toAppPath(base, window.location.pathname),
      state: window.history.state,
    };
  }

  const query = useMemo(() => {
    return new QueryParams({
      location,
      onChange(params) {
        if (params.size) {
          navigate(`?${params.toString()}`);
        } else {
          navigate('');
        }
      },
    });
  }, [location]);

  return (
    <RouterContext
      value={{
        location,
        navigate,
        query,
        base,
      }}>
      {children}
    </RouterContext>
  );
}
