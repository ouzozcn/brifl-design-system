import { type ReactNode, useEffect } from "react";
import { MemoryRouter, useLocation, useNavigate } from "react-router";

const readPath = () => `/${window.location.hash.slice(1)}`;

/** Keeps the page in the address as `#button`, for the preview that is one HTML file. */
export function AnchorRouter({ children }: { children: ReactNode }) {
  return (
    <MemoryRouter initialEntries={[readPath()]}>
      <SyncAnchor />
      {children}
    </MemoryRouter>
  );
}

function SyncAnchor() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (readPath() !== pathname) window.location.hash = pathname.slice(1);
  }, [pathname]);

  useEffect(() => {
    const follow = () => navigate(readPath());
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, [navigate]);

  return null;
}
