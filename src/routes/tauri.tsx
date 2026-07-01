import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense } from "react";

const TauriDemo = lazy(() => import("../components/TauriDemo"));

export const Route = createFileRoute("/tauri")({
  component: TauriPage,
});

function TauriPage() {
  return (
    <Suspense
      fallback={
        <div className="demo-page demo-center">
          <p className="demo-muted">Loading Tauri demo...</p>
        </div>
      }
    >
      <TauriDemo />
    </Suspense>
  );
}
