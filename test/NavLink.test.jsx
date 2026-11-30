import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { navigate, setLocation } from './utils';
import { BrowserRouter, NavLink, Route, Routes } from '../src';

describe('NavLink', () => {
  it('should correctly match loose NavLink', async () => {
    setLocation('/');
    const page = render(
      <BrowserRouter>
        <Routes>
          <Route path="/shop" render={<div>Shop</div>} />
          <Route path="/shops" render={<div>Shops</div>} />
        </Routes>
        <NavLink to="/shop">Shop</NavLink>
        <NavLink to="/shops">Shops</NavLink>
      </BrowserRouter>,
    );

    const shop = page.getByRole('link', { name: 'Shop' });
    const shops = page.getByRole('link', { name: 'Shops' });

    expect(shop.hasAttribute('aria-current')).toBe(false);
    expect(shops.hasAttribute('aria-current')).toBe(false);

    await navigate('/shop');
    expect(shop.hasAttribute('aria-current')).toBe(true);
    expect(shops.hasAttribute('aria-current')).toBe(false);

    await navigate('/shops');
    expect(shop.hasAttribute('aria-current')).toBe(false);
    expect(shops.hasAttribute('aria-current')).toBe(true);

    await navigate('/shops/1');
    expect(shop.hasAttribute('aria-current')).toBe(false);
    expect(shops.hasAttribute('aria-current')).toBe(true);

    await navigate('/other');
    expect(shop.hasAttribute('aria-current')).toBe(false);
    expect(shops.hasAttribute('aria-current')).toBe(false);
  });

  it('should correctly match precise NavLink', async () => {
    setLocation('/');
    const page = render(
      <BrowserRouter>
        <Routes>
          <Route path="/shop" render={<div>Shop</div>} />
          <Route path="/shops" render={<div>Shops</div>} />
        </Routes>
        <NavLink to="/shop" exact>
          Shop
        </NavLink>
        <NavLink to="/shops" exact>
          Shops
        </NavLink>
      </BrowserRouter>,
    );

    const shop = page.getByRole('link', { name: 'Shop' });
    const shops = page.getByRole('link', { name: 'Shops' });

    expect(shop.hasAttribute('aria-current')).toBe(false);
    expect(shops.hasAttribute('aria-current')).toBe(false);

    await navigate('/shop');
    expect(shop.hasAttribute('aria-current')).toBe(true);
    expect(shops.hasAttribute('aria-current')).toBe(false);

    await navigate('/shops');
    expect(shop.hasAttribute('aria-current')).toBe(false);
    expect(shops.hasAttribute('aria-current')).toBe(true);

    await navigate('/shops/1');
    expect(shop.hasAttribute('aria-current')).toBe(false);
    expect(shops.hasAttribute('aria-current')).toBe(false);

    await navigate('/other');
    expect(shop.hasAttribute('aria-current')).toBe(false);
    expect(shops.hasAttribute('aria-current')).toBe(false);
  });

  it('should allow NavLink outside the main context', async () => {
    setLocation('/shops/1');

    function Layout(props) {
      return (
        <div>
          <header>
            <NavLink to="/shops">Shops</NavLink>
            <NavLink to="/other">Other</NavLink>
          </header>
          <main>{props.children}</main>
        </div>
      );
    }

    const page = render(
      <BrowserRouter>
        <Routes>
          <Route path="/">
            <Layout>
              <Routes>
                <Route path="/shops/:id" render={<div>Shop 1</div>} />
              </Routes>
            </Layout>
          </Route>
          <Route render={<div>Not Found</div>} />
        </Routes>
      </BrowserRouter>,
    );

    const otherLink = page.getByRole('link', { name: 'Other' });
    expect(otherLink.hasAttribute('aria-current')).toBe(false);
  });
});
