import { Outlet } from "react-router";

export function ParentLayout() {
  return (
    <div className="min-h-screen bg-background">
      <Outlet />
    </div>
  );
}
