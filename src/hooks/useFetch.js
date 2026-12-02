import { useReducer, useEffect, useState, useCallback } from 'react';

const initialFetchState = { status: 'loading', data: null, error: null };

function fetchReducer(state, action) {
  switch (action.type) {
    case 'start':
      return { ...state, status: 'loading', error: null };
    case 'success':
      return { status: 'success', data: action.payload, error: null };
    case 'error':
      return { ...state, status: 'error', error: action.payload };
    default:
      return state;
  }
}

export function useFetch(url) {
  const [state, dispatch] = useReducer(fetchReducer, initialFetchState);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    dispatch({ type: 'start' });

    async function load() {
      try {
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) throw new Error(`السيرفر رد بـ ${res.status}`);
        const json = await res.json();
        dispatch({ type: 'success', payload: json });
      } catch (err) {
        if (err.name !== 'AbortError') dispatch({ type: 'error', payload: err.message });
      }
    }

    load();
    return () => controller.abort();
  }, [url, reloadKey]);

  // نغيّر المفتاح فالـ effect يشتغل تاني
  const refetch = useCallback(() => setReloadKey((k) => k + 1), []);

  return { ...state, refetch };
}