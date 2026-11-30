import { fireEvent, render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { setLocation } from './utils';
import { BrowserRouter, Link } from '../src';

describe('Link', () => {
  it('should not prevent default navigation when clicked with metaKey', () => {
    setLocation('/');
    const page = render(
      <BrowserRouter>
        <Link to="/shop">Shop</Link>
      </BrowserRouter>,
    );

    const link = page.getByRole('link', { name: 'Shop' });

    const clickEvent = new MouseEvent('click', {
      bubbles: true,
      cancelable: true,
      metaKey: true,
    });

    const preventDefaultSpy = vi.spyOn(clickEvent, 'preventDefault');

    fireEvent(link, clickEvent);

    expect(preventDefaultSpy).not.toHaveBeenCalled();
  });

  it('should not route when onClick calls preventDefault', () => {
    setLocation('/');
    const page = render(
      <BrowserRouter>
        <Link
          to="/shop"
          onClick={(evt) => {
            evt.preventDefault();
          }}>
          Shop
        </Link>
      </BrowserRouter>,
    );

    fireEvent.click(page.getByRole('link', { name: 'Shop' }));

    expect(window.location.pathname).toBe('/');
  });
});
