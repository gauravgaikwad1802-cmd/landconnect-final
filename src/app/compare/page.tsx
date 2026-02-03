import { Suspense } from "react";
import CompareClient from "./CompareClient";

export default function ComparePage() {
  return (
    <Suspense fallback={<div className="p-10 text-center">Loading Comparison...</div>}>
      <CompareClient />
    </Suspense>
  );
}

