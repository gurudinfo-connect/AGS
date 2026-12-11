import React, { createContext, useContext, useEffect, useState } from 'react';

/* Tiny hash router: URLs look like  #/services?x=1#ats  (path ? query # anchor).
   Hash routing means the built site works on any static host with no server rules. */

function parse() {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  const [beforeAnchor, ...rest] = raw.split('#');
  const anchor = rest.join('#');
  const [path, query = ''] = beforeAnchor.split('?');
  return { path: path || '/', query: new URLSearchParams(query), anchor };
}

const RouteContext = createContext(parse());

export function RouterProvider({ children }) {
  const [route, setRoute] = useState(parse);
  useEffect(() => {
    const onChange = () => setRoute(parse());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return <RouteContext.Provider value={route}>{children}</RouteContext.Provider>;
}

export const useRoute = () => useContext(RouteContext);

export function Link({ to, children, ...props }) {
  return (
    <a href={'#' + to} {...props}>
      {children}
    </a>
  );
}
