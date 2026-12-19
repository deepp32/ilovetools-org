import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { MessageSquare, ShieldCheck, Bug, HelpCircle, BookOpen } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact & Support — Help, Bug Reports & Feedback',
  description:
    'Get in touch with the iLoveTools team for technical support, bug reports, feature requests, or privacy and legal inquiries.',
  alternates: {
    canonical: '/contact',
  },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f5f5fa] dark:bg-[#0c0c0e] text-neutral-900 dark:text-neutral-100">
      <Header />

      <main className="flex-1 w-full max-w-4xl mx-auto px-4 py-12 sm:py-16">
        <div className="mb-10 text-center sm:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 text-xs font-medium mb-4">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Support &amp; Inquiries</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-900 dark:text-white mb-3">
            Contact iLoveTools
          </h1>
          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-2xl leading-relaxed">
            Need help with a file conversion, want to request a new browser utility, or have a privacy question? Reach our team directly using the channels below.
          </p>
        </div>

        {/* Contact Channels */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 flex items-center justify-center mb-4">
              <Bug className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-neutral-900 dark:text-white mb-1">
              Bug Reports &amp; Feature Requests
            </h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-3 leading-relaxed">
              Found an edge case with a specific file format or want to request a new tool? Open an issue on our public repository:
            </p>
            <a
              href="https://github.com/deepp32/ilovetools-org/issues"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 hover:underline"
            >
              github.com/deepp32/ilovetools-org/issues
            </a>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 flex items-center justify-center mb-4">
              <BookOpen className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-neutral-900 dark:text-white mb-1">
              Documentation &amp; Architecture
            </h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-3 leading-relaxed">
              Review how our 100% client-side tools process your files locally with zero server uploads:
            </p>
            <Link
              href="/about"
              className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 hover:underline"
            >
              Read About iLoveTools &amp; Privacy Architecture →
            </Link>
          </div>
        </div>

        {/* Helpful Troubleshooting */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-neutral-900" />
            Quick Troubleshooting Before Reaching Out
          </h2>

          <div className="space-y-4">
            <div className="p-5 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800">
              <h3 className="font-semibold text-neutral-900 dark:text-white mb-1">
                1. Why did a large video or PDF fail to process?
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Because all processing happens locally on your device for maximum privacy, available browser RAM determines the maximum file size your device can handle. Closing unused browser tabs before processing large 4K videos or 500+ page PDFs usually resolves memory limits.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800">
              <h3 className="font-semibold text-neutral-900 dark:text-white mb-1">
                2. Can you recover a file I converted earlier?
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                No—by design, iLoveTools never uploads, logs, or stores your documents on any server. Once you close or refresh your browser tab, all temporary in-memory blobs are permanently cleared.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800">
              <h3 className="font-semibold text-neutral-900 dark:text-white mb-1">
                3. Where can I read your Privacy Policy and Terms?
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                You can review our{' '}
                <Link href="/privacy" className="text-neutral-900 dark:text-neutral-100 font-medium hover:underline">
                  Privacy Policy
                </Link>
                ,{' '}
                <Link href="/terms" className="text-neutral-900 dark:text-neutral-100 font-medium hover:underline">
                  Terms of Service
                </Link>
                , and{' '}
                <Link href="/about" className="text-neutral-900 dark:text-neutral-100 font-medium hover:underline">
                  About Us
                </Link>{' '}
                pages anytime.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-neutral-50/70 dark:bg-neutral-950/30 border border-neutral-200 dark:border-neutral-800 flex items-center gap-3 text-xs sm:text-sm text-neutral-800 dark:text-neutral-300">
            <ShieldCheck className="w-5 h-5 shrink-0" />
            <span>
              Security Tip: Never email confidential files or passwords when reporting a bug—describe the file format and browser version instead.
            </span>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
