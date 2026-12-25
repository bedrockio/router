import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';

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

  // Whether the navigation in progress leaves the scroll position alone.
  const keepScrollRef = useRef(false);

  const navigate = useMemo(() => {
    return createNavigate(base, (keepScroll) => {
      keepScrollRef.current = keepScroll;
    });
  }, [base]);

  const [location, setLocation] = useState(getLocation);

  // Using layout effect here so that the router can be
  // ready for navigation when child routes are mounted.
  useLayoutEffect(() => {
    const updateLocation = () => {
      setLocation(getLocation);
    };

    // The browser restores the scroll position itself on back and forward.
    const onPopState = () => {
      keepScrollRef.current = true;
      updateLocation();
    };

    window.addEventListener('popstate', onPopState);
    window.addEventListener('pushstate', updateLocation);
    window.addEventListener('replacestate', updateLocation);

    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('pushstate', updateLocation);
      window.removeEventListener('replacestate', updateLocation);
    };
  }, []);

  useEffect(() => {
    if (!keepScrollRef.current) {
      window.scrollTo(0, 0);
    }
    keepScrollRef.current = false;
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
