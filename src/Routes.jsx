import { match } from 'path-to-regexp';

import {
  Children,
  cloneElement,
  isValidElement,
  useContext,
  useMemo,
} from 'react';

import { RouterContext } from './context';
import useLocation from './useLocation';

const OPTIONAL_REG = /\/:(\w+)\?/g;

/**
 * A route to resolve a component based on location.
 *
 * @typedef {Object} RoutesProps
 * @property {React.ReactElement} children
 * @param {RoutesProps} props
 */
export default function Routes(props) {
  const { children } = props;

  const location = useLocation();
  const parent = useContext(RouterContext);

  const routes = useMemo(() => {
    return Children.toArray(children).map((node) => {
      // @ts-ignore
      let { path = '*', exact = false } = node.props;

      path = path.replace(OPTIONAL_REG, '{/:$1}');

      if (!exact) {
        if (path === '/') {
          path = '*';
        }
      }

      if (path.endsWith('*')) {
        path += 'splat';
      }

      const matcher = match(path, {
        end: exact,
      });

      return {
        node,
        path,
        matcher,
      };
    });
  }, [children]);

  const route = matchRoute(routes, location);

  if (!route) {
    return null;
  }

  const { node } = route;

  return (
    <RouterContext value={{ ...parent, current: route }}>
      {cloneElement(node, {
        children: getElementForNode(node),
      })}
    </RouterContext>
  );
}

function matchRoute(routes, location) {
  const { pathname } = location;
  for (let route of routes) {
    const match = route.matcher(pathname);
    if (match) {
      return {
        ...route,
        params: match.params,
      };
    }
  }
}

function getElementForNode(node) {
  const { render, children } = node.props;
  const content = render || children;
  if (isValidElement(content)) {
    return content;
  } else if (content) {
    const Component = content;
    return <Component />;
  }
}
