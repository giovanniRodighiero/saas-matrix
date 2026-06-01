import { Outlet } from "react-router-dom";

export function Layout() {
  return (
    <div className="mx-auto flex min-h-dvh max-w-lg flex-col bg-surface">
      <Outlet />
    </div>
  );
}
