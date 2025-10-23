import UserInfoPanel from "./UserInfoPanel";
import HotTagsPanel from "./HotTagsPanel";
import SystemInfoPanel from "./SystemInfoPanel";

export default function Sidebar() {
  return (
    <aside className="space-y-4">
      {/* User Info Panel */}
      <UserInfoPanel />
      {/* Hot Tags */}
      <HotTagsPanel />
      {/* System Panel */}
      <SystemInfoPanel />
    </aside>
  );
}