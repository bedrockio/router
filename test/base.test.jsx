import { fireEvent, render } from '@testing-library/react';
import { useEffect } from 'react';
import { describe, expect, it } from 'vitest';

import {
  BrowserRouter,
  Link,
  NavLink,
  Redirect,
  Route,
  Routes,
  clearRedirectUrl,
  useLocation,
  useNavigate,
} from '../src';

import { assertText, navigate, setLocation } from './utils';

describe('base', () => {
  it('should match routes on the path without the base', async () => {
    setLocation('/members/claims');

    function Claims() {
      const location = useLocation();
      return <div role="path">{location.pathname}</div>;
    }

    const page = render(
      <BrowserRouter base="/members">
        <Routes>
          <Route path="/" render={<div>Home</div>} exact />
          <Route path="/claims" render={Claims} exact />
        </Routes>
      </BrowserRouter>,
    );

    expect(page.getByRole('path').textContent).toBe('/claims');

    await navigate('/members/');
    await assertText(page, 'Home');
  });

  it('should match the root route at the base without a trailing slash', async () => {
    setLocation('/members');

    const page = render(
      <BrowserRouter base="/members">
        <Routes>
          <Route path="/" render={<div>Home</div>} exact />
          <Route render={<div>Not Found</div>} />
        </Routes>
      </BrowserRouter>,
    );

    await assertText(page, 'Home');
  });

  it('should link and navigate under the base', async () => {
    setLocation('/members/');

    const page = render(
      <BrowserRouter base="/members">
        <Link to="/settings">Settings</Link>
      </BrowserRouter>,
    );

    const link = page.getByRole('link', {
      name: 'Settings',
    });
    expect(link.getAttribute('href')).toBe('/members/settings');

    fireEvent.click(link);
    expect(window.location.pathname).toBe('/members/settings');
  });

  it('should navigate under the base', async () => {
    setLocation('/members/');

    function Home() {
      const navigate = useNavigate();

      useEffect(() => {
        navigate('/claims?foo=bar');
      }, []);

      return null;
    }

    render(
      <BrowserRouter base="/members">
        <Home />
      </BrowserRouter>,
    );

    expect(window.location.pathname).toBe('/members/claims');
    expect(window.location.search).toBe('?foo=bar');
  });

  it('should mark the current NavLink', async () => {
    setLocation('/members/claims/1');

    const page = render(
      <BrowserRouter base="/members">
        <NavLink to="/claims">Claims</NavLink>
        <NavLink to="/settings">Settings</NavLink>
      </BrowserRouter>,
    );

    const claims = page.getByRole('link', {
      name: 'Claims',
    });
    const settings = page.getByRole('link', {
      name: 'Settings',
    });
    expect(claims.hasAttribute('aria-current')).toBe(true);
    expect(settings.hasAttribute('aria-current')).toBe(false);
  });

  it('should redirect under the base and capture the path without it', async () => {
    setLocation('/members/claims/1');

    render(
      <BrowserRouter base="/members">
        <Routes>
          <Route path="/sign-in" render={<div>Sign in</div>} exact />
          <Redirect to="/sign-in" capture />
        </Routes>
      </BrowserRouter>,
    );

    await navigate('/members/claims/1');
    expect(window.location.pathname).toBe('/members/sign-in');
    expect(localStorage.getItem('redirectUrl')).toBe('/claims/1');

    clearRedirectUrl();
  });

  it('should treat a base of "/" as no base', async () => {
    setLocation('/');

    const page = render(
      <BrowserRouter base="/">
        <Link to="/settings">Settings</Link>
      </BrowserRouter>,
    );

    const link = page.getByRole('link', {
      name: 'Settings',
    });
    expect(link.getAttribute('href')).toBe('/settings');
  });
});
