import { useMemo } from 'react';

import { RouterContext } from './context';
import { createNavigate } from './navigation';

/**
 * Static router for SSR and SSG.
 *
 * @typedef {Object} StaticRouterProps
 * @property {string} path - The static path to use.
 * @property {React.ReactElement} children
 * @property {string} [base] - The path the app is served under, e.g. "/members".
 * @param {StaticRouterProps} props
 */
export default function StaticRouter(props) {
  const { base } = props;

  const location = {
    pathname: props.path,
  };

  const navigate = useMemo(() => {
    return createNavigate(base);
  }, [base]);

  return (
    <RouterContext.Provider value={{ location, navigate, base }}>
      {props.children}
    </RouterContext.Provider>
  );
}
