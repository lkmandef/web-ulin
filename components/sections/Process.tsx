import {
  Code2,
  FileCheck2,
  MessageSquare,
  Send,
  SlidersHorizontal,
} from "lucide-react";
import { PROCESS_STEPS, type ProcessStep } from "@/data/ulin-content";

function StepIcon({ name }: { name: ProcessStep["iconName"] }) {
  switch (name) {
    case "message":
      return <MessageSquare className="h-5 w-5 text-[#111111]" aria-hidden="true" />;
    case "file-check":
      return <FileCheck2 className="h-5 w-5 text-[#111111]" aria-hidden="true" />;
    case "code":
      return <Code2 className="h-5 w-5 text-[#111111]" aria-hidden="true" />;
    case "sliders":
      return (
        <SlidersHorizontal className="h-5 w-5 text-[#111111]" aria-hidden="true" />
      );
    case "send":
      return <Send className="h-5 w-5 text-[#111111]" aria-hidden="true" />;
  }
}

export function Process() {
  return (
    <section id="proses" className="nexto-section scroll-mt-0 md:-scroll-mt-1">
      <div className="nexto-wrap">
        <div className="nexto-dashed mb-14" />

        <div className="nexto-section-head">
          <div>
            <h2>
              Jelas dari obrolan pertama sampai{" "}
              <em className="font-normal italic">serah terima.</em>
            </h2>
          </div>
          <p className="nexto-section-lede">
            Kami menyepakati kebutuhan dan ruang lingkup terlebih dahulu agar proses pengerjaan terarah.
          </p>
        </div>

        <ol className="nexto-process-timeline list-none p-0">
          {PROCESS_STEPS.map((step, index) => (
            <li key={step.number} className="nexto-process-step">
              <div className="nexto-process-node-row">
                <div className="nexto-process-node">
                  <span className="text-[0.75rem] font-bold text-[#111111] tabular-nums">
                    {step.number}
                  </span>
                </div>
                {index < PROCESS_STEPS.length - 1 && (
                  <div className="nexto-process-connector" aria-hidden="true">
                    <div className="nexto-process-connector-line" />
                    <div className="nexto-process-connector-arrow" />
                  </div>
                )}
              </div>

              <div className="nexto-card nexto-process-card">
                <div className="flex items-center justify-between gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-[12px] border border-black/6 bg-[#f5f5f5]">
                    <StepIcon name={step.iconName} />
                  </span>
                  <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full border-[1.5px] border-black/12 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.05)] md:hidden">
                    <span className="text-[0.75rem] font-bold text-[#111111] tabular-nums">
                      {step.number}
                    </span>
                  </span>
                </div>
                <h3 className="mt-4 text-[1.0625rem] font-semibold tracking-[-0.02em] text-[#0f0f0f]">
                  {step.title}
                </h3>
                <p className="mt-2 text-[0.875rem] leading-[1.6] text-[#595959] text-pretty">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
