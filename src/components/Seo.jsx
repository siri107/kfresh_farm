import { useEffect } from 'react';

export default function Seo({ title, description }) {
  useEffect(() => {
    document.title = `${title} | Vajra Farms`;
    const set = (selector, value) => document.querySelector(selector)?.setAttribute('content', value);
    set('meta[name="description"]', description);
    set('meta[property="og:title"]', document.title);
    set('meta[property="og:description"]', description);
  }, [title, description]);
  return null;
}
