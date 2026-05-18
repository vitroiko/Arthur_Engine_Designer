import React, { Suspense, useState } from "react";
import { getRegistry, getApprovedVersion, type VersionEntry } from "../registry/version-registry";

interface VersionSwitcherProps {
  children?: React.ReactNode;
}

export default function VersionSwitcher({ children }: VersionSwitcherProps) {
  const registry = getRegistry();
  const approved = getApprovedVersion();
  const [activeId, setActiveId] = useState<string>(approved?.id ?? "");

  const active = registry.find((v) => v.id === activeId) ?? approved;
  const ActiveComponent = active ? React.lazy(active.component) : null;

  return (
    <div className="version-switcher">
      <div className="version-switcher__toolbar">
        {registry.map((v: VersionEntry) => (
          <button
            key={v.id}
            onClick={() => setActiveId(v.id)}
            data-active={v.id === activeId}
            data-status={v.status}
          >
            {v.title}
            <span className="version-switcher__badge">{v.status}</span>
          </button>
        ))}
      </div>

      <div className="version-switcher__viewport">
        {ActiveComponent && (
          <Suspense fallback={<div>Loading version…</div>}>
            <ActiveComponent>{children}</ActiveComponent>
          </Suspense>
        )}
      </div>
    </div>
  );
}
