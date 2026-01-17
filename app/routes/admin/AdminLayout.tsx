import { Outlet } from "react-router";

function AdminLayout() {
  return (
    <div className="admin-layout">
      AdminLayout
      <aside className="w-full max-w-67.5 hidden lg:block">Sidebar</aside>
      <aside className="children">
        <Outlet />
      </aside>
    </div>
  );
}

export default AdminLayout;
