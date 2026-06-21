"use client";

import { useState } from "react";
import { ProductPageShell } from "@/components/product/shared/ProductPageShell";
import { ResultsHeader } from "./ResultsHeader";
import { ResultsOverview } from "./ResultsOverview";
import { ResultsTabContent } from "./ResultsTabContent";
import { ResultsTabs } from "./ResultsTabs";
import type { TabKey } from "./types";
import styles from "./css/ResultsPage.module.css";

export function ResultsPage() {
  const [activeTab, setActiveTab] = useState<TabKey>("overview");

  return (
    <main className={styles.resultsPage}>
      <ProductPageShell size="wide" className="py-5 sm:py-6 lg:py-7">
        <ResultsHeader />

        <div className="mt-4">
          <ResultsTabs activeTab={activeTab} onChange={setActiveTab} />
        </div>

        {activeTab === "overview" ? (
          <ResultsOverview onOpenTab={setActiveTab} />
        ) : (
          <ResultsTabContent activeTab={activeTab} onOpenTab={setActiveTab} />
        )}
      </ProductPageShell>
    </main>
  );
}
