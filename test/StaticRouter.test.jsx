import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { Redirect, StaticRouter } from '../src';

describe('StaticRouter', () => {
  it('should render a Redirect', async () => {
    expect(() => {
      renderToString(
        <StaticRouter path="/">
          <Redirect to="/login" />
        </StaticRouter>,
      );
    }).not.toThrow();
  });
});
