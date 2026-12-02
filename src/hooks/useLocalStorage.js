import { useState, useEffect } from 'react';

export function useLocalStorage(key, initialValue) {
  // بنقرا القيمة المحفوظة مرة واحدة بس في الأول
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved !== null ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  // وكل ما القيمة تتغير نحفظها
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // لو المتصفح مانع التخزين نكمّل عادي
    }
  }, [key, value]);

  return [value, setValue];
}