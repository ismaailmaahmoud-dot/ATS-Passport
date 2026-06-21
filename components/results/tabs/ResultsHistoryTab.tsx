import { ProductCard } from "@/components/product/shared/ProductCard";
import { historyItems } from "../data";
import { TabSectionHeader } from "./ResultsTabShared";

export function ResultsHistoryTab() {
  return (
    <section className="mt-4">
      <ProductCard className="p-5">
        <TabSectionHeader
          eyebrow="Saved reports"
          title="Previous analysis reports"
          description="Later this will come from your real saved reports. For now, this shows how the history section will work."
        />

        <div className="mt-5 overflow-hidden rounded-[12px] border border-[#dde5ee] [html[data-theme='dark']_&]:border-white/10">
          {historyItems.map((item) => (
            <div
              key={`${item.role}-${item.company}-${item.date}`}
              className="grid gap-3 border-b border-[#dde5ee] px-4 py-3 last:border-b-0 [html[data-theme='dark']_&]:border-white/10 md:grid-cols-[minmax(0,1fr)_130px_130px]"
            >
              <div>
                <strong className="block text-[13px] text-[#121827] [html[data-theme='dark']_&]:text-white">
                  {item.role}
                </strong>

                <span className="text-[12px] text-[#526078] [html[data-theme='dark']_&]:text-white/58">
                  {item.company}
                </span>
              </div>

              <span className="text-[12px] font-bold text-[#121827] [html[data-theme='dark']_&]:text-white">
                {item.score}
              </span>

              <span className="text-[12px] text-[#526078] [html[data-theme='dark']_&]:text-white/58">
                {item.date}
              </span>
            </div>
          ))}
        </div>
      </ProductCard>
    </section>
  );
}
