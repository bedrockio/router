import { act, fireEvent, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { setLocation } from './utils';
import { BrowserRouter, Link, useNavigate } from '../src';

describe('scrolling', () => {
  let scrollTo;

  beforeEach(() => {
    setLocation('/');
    scrollTo = vi.spyOn(window, 'scrollTo');
  });

  afterEach(() => {
    scrollTo.mockRestore();
  });

  function renderPage() {
    let navigate;

    function Page() {
      navigate = useNavigate();
      return (
        <>
          <Link to="/shop">Shop</Link>
          <Link to="/photo" keepScroll>
            Photo
          </Link>
        </>
      );
    }

    const page = render(
      <BrowserRouter>
        <Page />
      </BrowserRouter>,
    );
    scrollTo.mockClear();

    return {
      page,
      navigate,
    };
  }

  it('should scroll to the top when a link is clicked', () => {
    const { page } = renderPage();
    fireEvent.click(page.getByRole('link', { name: 'Shop' }));
    expect(window.location.pathname).toBe('/shop');
    expect(scrollTo).toHaveBeenCalledWith(0, 0);
  });

  it('should not scroll when a link has keepScroll', () => {
    const { page } = renderPage();
    const link = page.getByRole('link', { name: 'Photo' });
    fireEvent.click(link);
    expect(window.location.pathname).toBe('/photo');
    expect(link.hasAttribute('keepscroll')).toBe(false);
    expect(scrollTo).not.toHaveBeenCalled();
  });

  it('should not scroll when navigating without scroll', () => {
    const { navigate } = renderPage();
    act(() => {
      navigate.withoutScroll('/photo');
    });
    expect(window.location.pathname).toBe('/photo');
    expect(scrollTo).not.toHaveBeenCalled();
  });

  it('should scroll again on the navigation after one without scroll', () => {
    const { navigate } = renderPage();
    act(() => {
      navigate.withoutScroll('/photo');
    });
    act(() => {
      navigate('/shop');
    });
    expect(scrollTo).toHaveBeenCalledTimes(1);
  });

  it('should not scroll when going back or forward', async () => {
    renderPage();
    // Pushes first, which scrolls; only the popstate after it is checked.
    act(() => {
      setLocation('/shop');
    });
    scrollTo.mockClear();
    await act(async () => {
      window.dispatchEvent(new PopStateEvent('popstate'));
    });
    expect(scrollTo).not.toHaveBeenCalled();
  });
});
