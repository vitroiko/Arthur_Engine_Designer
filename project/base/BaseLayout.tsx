// Approved base layout — immutable unless explicitly promoted.
// Do not modify directly. Create a version override in /versions instead.
import React from "react";

export interface BaseLayoutProps {
  children?: React.ReactNode;
}

export default function BaseLayout({ children }: BaseLayoutProps) {
  return (
    <div className="base-layout">
      {children}
    </div>
  );
}
