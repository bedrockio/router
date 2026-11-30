import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { navigate, setLocation } from './utils';
import { BrowserRouter, Route, Routes } from '../src';

describe('BrowserRouter', () => {
  it('should render the router', async () => {
    const page = render(
      <BrowserRouter>
        <Routes>
          <Route path="*" render={<div>Splat</div>} />
        </Routes>
      </BrowserRouter>,
    );
    expect(page.queryByText('Splat')).not.toBeNull();
  });

  it('should find the root page', async () => {
    window.history.pushState({}, '', '/');
    const page = render(
      <BrowserRouter>
        <Routes>
          <Route path="/page" render={<div>Page</div>} />
          <Route path="/" render={<div>Root</div>} />
        </Routes>
      </BrowserRouter>,
    );
    expect(page.queryByText('Root')).not.toBeNull();
  });

  it('should find an individual page', async () => {
    window.history.pushState({}, '', '/page');
    const page = render(
      <BrowserRouter>
        <Routes>
          <Route path="/page" render={<div>Page</div>} />
          <Route path="/" render={<div>Root</div>} />
        </Routes>
      </BrowserRouter>,
    );
    expect(page.queryByText('Page')).not.toBeNull();
  });

  it('should render a root page with a catch-all at the end', async () => {
    setLocation('/');

    const page = render(
      <BrowserRouter>
        <Routes>
          <Route path="/" render={<div>Dashboard</div>} exact />
          <Route render={<div>Not Found</div>} />
        </Routes>
      </BrowserRouter>,
    );

    expect(page.queryByText('Dashboard')).not.toBeNull();

    await navigate('/other');

    expect(page.queryByText('Not Found')).not.toBeNull();
  });

  it('should nesting routers', async () => {
    setLocation('/shops/1');

    const page = render(
      <BrowserRouter>
        <Routes>
          <Route path="/foo" render={<div>Foo</div>} />
          <Route path="/shops">
            <Routes>
              <Route path="/shops/:id" render={<div>Shop 1</div>} />
            </Routes>
          </Route>
          <Route render={<div>Not Found</div>} />
        </Routes>
      </BrowserRouter>,
    );

    expect(page.queryByText('Shop 1')).not.toBeNull();
  });

  it('should throw error when context not provided', async () => {
    expect(() => {
      render(
        <Routes>
          <Route path="*" render={<div>Splat</div>} />
        </Routes>,
      );
    }).toThrow('No context provided. You might need to add <BrowserRouter>.');
  });
});
