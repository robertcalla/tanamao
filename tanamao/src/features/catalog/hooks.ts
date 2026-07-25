import { useCallback, useEffect, useState } from 'react';

import * as api from './api';
import type { Category, Professional } from './types';

/**
 * Hooks de leitura assíncrona. Encapsulam o estado de loading/erro num único
 * lugar. A intenção é que, ao adotar React Query, estes hooks sejam reescritos
 * com `useQuery` sem alterar nenhuma tela consumidora.
 */

type AsyncState<T> = {
  data: T;
  loading: boolean;
  error: Error | null;
};

function useAsync<T>(loader: () => Promise<T>, initial: T): AsyncState<T> {
  const [state, setState] = useState<AsyncState<T>>({
    data: initial,
    loading: true,
    error: null,
  });

  useEffect(() => {
    let active = true;
    setState((prev) => ({ ...prev, loading: true, error: null }));

    loader()
      .then((data) => {
        if (active) setState({ data, loading: false, error: null });
      })
      .catch((error: Error) => {
        if (active) setState((prev) => ({ ...prev, loading: false, error }));
      });

    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return state;
}

export function useCategories() {
  return useAsync<Category[]>(api.getCategories, []);
}

export function useFeaturedProfessionals() {
  return useAsync<Professional[]>(api.getFeaturedProfessionals, []);
}

export function useProfessionalsByCategory(categorySlug: string) {
  const loader = useCallback(() => api.getProfessionals(categorySlug), [categorySlug]);
  const [state, setState] = useState<AsyncState<Professional[]>>({
    data: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    let active = true;
    setState((prev) => ({ ...prev, loading: true }));
    loader()
      .then((data) => active && setState({ data, loading: false, error: null }))
      .catch((error: Error) => active && setState((prev) => ({ ...prev, loading: false, error })));
    return () => {
      active = false;
    };
  }, [loader]);

  return state;
}

export function useProfessional(id: string) {
  const loader = useCallback(() => api.getProfessional(id), [id]);
  const [state, setState] = useState<AsyncState<Professional | undefined>>({
    data: undefined,
    loading: true,
    error: null,
  });

  useEffect(() => {
    let active = true;
    setState((prev) => ({ ...prev, loading: true }));
    loader()
      .then((data) => active && setState({ data, loading: false, error: null }))
      .catch((error: Error) => active && setState((prev) => ({ ...prev, loading: false, error })));
    return () => {
      active = false;
    };
  }, [loader]);

  return state;
}
