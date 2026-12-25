import { renderHook } from 'test/test-utils';

import { useReturnTo } from './useReturnTo';

describe('useReturnTo', () => {
  it('falls back when `returnTo` is a script URL', () => {
    const { result } = renderHook(() => useReturnTo('/fallback'), { search: '?returnTo=javascript:alert(1)' });

    expect(result.current.returnTo).toBe('/fallback');
  });
});
