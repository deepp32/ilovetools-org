import React from 'react';
import Link from 'next/link';
import Footer from '@/components/Footer';
import AdBanner from '@/components/AdBanner';
import HomeCatalogClient from '@/components/HomeCatalogClient';
import { STARTER_TOOLS } from '@/config/tools';
import { TOPIC_CLUSTERS } from '@/config/clusters';
import { getClusterIconTheme } from '@/config/toolIcons';
import { ArrowRight } from 'lucide-react';

export const dynamic = 'force-static';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f5f5fa] dark:bg-[#0c0c0e] text-[#16161a] dark:text-neutral-100 font-sans">
      <HomeCatalogClient>
        {/* Topic Cluster Hubs Section (Server-Rendered Static HTML) */}
        <section className="mt-12 pt-10 border-t border-neutral-200/80 dark:border-neutral-800">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
            <div>
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
                Explore by Tool Hub
              </h2>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
                Browse curated tool collections, format cheat sheets, and step-by-step guides by workflow.
              </p>
            </div>
            <Link
              href="/blog"
              className="text-xs font-semibold text-rose-600 dark:text-rose-400 hover:underline inline-flex items-center gap-1 shrink-0"
            >
              Guides &amp; Tutorials
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TOPIC_CLUSTERS.map((cluster) => {
              const { Icon, badgeColor } = getClusterIconTheme(cluster.slug);
              return (
                <Link
                  key={cluster.slug}
                  href={`/${cluster.slug}`}
                  className="group p-5 rounded-xl bg-white dark:bg-[#141418] border border-neutral-200/90 dark:border-neutral-800 hover:border-rose-300 dark:hover:border-rose-500/50 transition-all shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:shadow-md flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3.5">
                      <div className={`w-10 h-10 rounded-lg ${badgeColor} flex items-center justify-center shrink-0`}>
                        <Icon className="w-5 h-5" strokeWidth={1.75} />
                      </div>
                      <span className="font-mono text-[10px] font-semibold px-2 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300">
                        {cluster.toolSlugs.length} TOOLS
                      </span>
                    </div>
                    <h3 className="font-semibold text-[15px] text-neutral-900 dark:text-neutral-100 group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors mb-1.5">
                      {cluster.name}
                    </h3>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 line-clamp-2 leading-relaxed">
                      {cluster.heroSummary}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between text-xs font-semibold text-neutral-700 dark:text-neutral-300 group-hover:text-rose-600 dark:group-hover:text-rose-400">
                    <span>Open {cluster.name} Hub</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Below-the-Fold Comparison & FAQ */}
        <section className="mt-14 pt-10 border-t border-neutral-200/80 dark:border-neutral-800 space-y-8">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
              iLoveTools vs. Cloud File Converters
            </h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Cloud converters upload your documents to remote servers and gate tasks behind accounts. iLoveTools runs all {STARTER_TOOLS.length} utilities locally in your browser using WebAssembly, WebCodecs, and Canvas.
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-[#141418]">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-neutral-200 dark:border-neutral-800 bg-[#f5f5fa] dark:bg-[#0c0c0e]">
                  <th className="py-3 px-4 font-semibold text-neutral-900 dark:text-neutral-100">Feature</th>
                  <th className="py-3 px-4 font-semibold text-rose-600 dark:text-rose-400">iLoveTools.org</th>
                  <th className="py-3 px-4 font-semibold text-neutral-500 dark:text-neutral-400">Cloud converters</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200/70 dark:divide-neutral-800/70 text-neutral-600 dark:text-neutral-300">
                <tr>
                  <td className="py-3 px-4 font-medium text-neutral-900 dark:text-neutral-100">File privacy</td>
                  <td className="py-3 px-4">100% local in-browser processing (0 server uploads)</td>
                  <td className="py-3 px-4">Uploaded and stored temporarily on remote servers</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-neutral-900 dark:text-neutral-100">Daily limits</td>
                  <td className="py-3 px-4">Unlimited free conversions</td>
                  <td className="py-3 px-4">Quota caps and paid upgrade prompts</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-neutral-900 dark:text-neutral-100">Video &amp; exact KB portals</td>
                  <td className="py-3 px-4">Includes Video Crop/Compress + 20KB/50KB/100KB/200KB limiters</td>
                  <td className="py-3 px-4">Mostly PDF-only, no exact KB portal presets</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl bg-white dark:bg-[#141418] border border-neutral-200/90 dark:border-neutral-800">
              <h3 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-1.5">
                Are confidential PDFs and videos safe?
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Yes. All {STARTER_TOOLS.length} tools execute locally on your device. Neither your source files nor your downloads touch an external server.
              </p>
            </div>
            <div className="p-5 rounded-xl bg-white dark:bg-[#141418] border border-neutral-200/90 dark:border-neutral-800">
              <h3 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-1.5">
                Which browsers and devices are supported?
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                iLoveTools works in modern Chrome, Edge, Safari, and Firefox across desktop and mobile with no installation required.
              </p>
            </div>
          </div>
        </section>
      </HomeCatalogClient>

      <Footer />
      <AdBanner placement="sticky-footer" />
    </div>
  );
}
