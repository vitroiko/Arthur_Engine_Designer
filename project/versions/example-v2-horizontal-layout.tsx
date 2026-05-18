// Experimental version — registered in version-registry.ts.
// Isolates only the layout override; does not touch base or other versions.
import React from "react";
import type { BaseLayoutProps } from "../base/BaseLayout";

export default function HorizontalLayout({ children }: BaseLayoutProps) {
  return (
    <div className="base-layout base-layout--horizontal">
      {children}
    </div>
  );
}
