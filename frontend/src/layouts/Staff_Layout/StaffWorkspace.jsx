import React, { Suspense } from "react";

export default function StaffWorkspace({ sections = {}, activeTab, entity }) {
  const ActiveSection = sections[activeTab] || null;

  return (
    <main className="staff-main" data-workspace-entity={entity}>
      <div className="staff_workspace">
        <Suspense fallback={<div className="section-loading">Loading…</div>}>
          {ActiveSection ? (
            <ActiveSection />
          ) : (
            <div className="staff-workspace-empty">
              <h2>Workspace not configured</h2>
              <p>
                No page component is registered for <strong>{String(activeTab || "this section")}</strong>
                {entity ? ` in the ${entity} workspace.` : "."}
              </p>
              <p>Connect this navigation item's ID to a component in the entity's sections configuration.</p>
            </div>
          )}
        </Suspense>
      </div>
    </main>
  );
}
