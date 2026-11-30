import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { navigate, setLocation } from './utils';
import { BrowserRouter, Route, Routes, useParams } from '../src';

describe('useParams', () => {
  it('should correctly get URL params', async () => {
    setLocation('/shops/1');

    function Detail() {
      const params = useParams();
      return (
        <div role="shop" id={params.id}>
          Shop
        </div>
      );
    }

    const page = render(
      <BrowserRouter>
        <Routes>
          <Route path="/shops/:id" render={Detail} />
        </Routes>
      </BrowserRouter>,
    );

    const shop = page.getByRole('shop');
    expect(shop.id).toBe('1');

    await navigate('/shops/500');
    expect(shop.id).toBe('500');
  });
});
