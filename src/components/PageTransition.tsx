import { useLocation } from 'react-router-dom';

export const PageTransition = ({ children }: { children: React.ReactNode }) => {
  const { pathname } = useLocation();
  return <div key={pathname} className="page-enter">{children}</div>;
};
