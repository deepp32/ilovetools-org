import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ShieldCheck, Cpu, Lock, Zap, CheckCircle2, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About iLoveTools — 100% Private In-Browser File Utilities',
  description:
    'Learn how iLoveTools delivers 32 free PDF, image, video, and productivity utilities running 100% locally in your browser with zero server uploads.',
  alternates: {
    canonical: '/about',
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100">
      <Header />

      <main className="flex-1 w-full max-w-4xl mx-auto px-4 py-12 sm:py-16">
        <div className="mb-10 text-center sm:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900 text-rose-600 dark:text-rose-400 text-xs font-medium mb-4">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>About iLoveTools.org</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-900 dark:text-white mb-4">
            Private, Fast File Utilities Built for Your Browser
          </h1>
          <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
            iLoveTools is an independent web utility platform offering 32 free tools for PDF editing, document conversion, image optimization, video compression, and everyday text productivity—without uploading your private files to any remote server.
          </p>
        </div>

        {/* Core Architecture Mission */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4">
              <Lock className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-neutral-900 dark:text-white mb-2">
              Why Zero-Upload Matters
            </h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Traditional online PDF and media tools upload your contracts, tax forms, ID scans, and personal videos to cloud servers for processing. iLoveTools eliminates that risk by running every conversion directly inside your browser sandbox.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-rose-100 dark:bg-rose-900/40 text-rose-600 dark:text-rose-400 flex items-center justify-center mb-4">
              <Cpu className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-neutral-900 dark:text-white mb-2">
              Modern Browser Technology
            </h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              By combining browser-native WebCodecs hardware acceleration, Mediabunny media pipelines, WebAssembly, pdf-lib vector manipulation, and HTML5 Canvas rendering, your device processes files in seconds with zero upload wait time.
            </p>
          </div>
        </div>

        {/* What We Offer */}
        <section className="space-y-4 mb-12">
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">
            What You Can Do on iLoveTools
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
            Whether you are a student formatting a thesis, a developer compressing assets, or a small business preparing client contracts, our 32 utilities cover five core categories:
          </p>
          <ul className="space-y-3 text-sm sm:text-base text-neutral-700 dark:text-neutral-300">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              <span>
                <strong>PDF Utilities (11 Tools):</strong> Resize PDF to ISO A4, Convert PDF to ZIP, Merge, Split, Rotate, Compress, Watermark, Add Page Numbers, Image to PDF, Word to PDF, and Google Docs to PDF.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              <span>
                <strong>Document &amp; Format Converters (7 Tools):</strong> PDF to Excel (.xlsx), PDF to Word (.docx), PDF to PowerPoint (.pptx), Apple HEIC to JPG, PDF to JPG, PNG to JPG, and JPG to PNG.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              <span>
                <strong>Image &amp; Pixel Optimization (5 Tools):</strong> General Image Compressor, exact target compressors (50KB &amp; 100KB), Photo Crop &amp; Aspect Ratio Editor, and Pixel Resizer.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              <span>
                <strong>Video &amp; Audio Tools (5 Tools):</strong> Hardware-accelerated Video Compressor, Video Cropper, Video to Audio Extractor, Video to GIF Maker, and Audio Track Remover.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              <span>
                <strong>Productivity Studio (4 Tools):</strong> High-resolution QR Code Generator, Cryptographic Password Generator, Word &amp; Character Counter, and 9-mode Case Converter.
              </span>
            </li>
          </ul>
        </section>

        {/* CTA Banner */}
        <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-neutral-900 dark:text-white mb-1 flex items-center gap-2">
              <Zap className="w-4 h-4 text-rose-500" />
              Have Feedback or Found a Bug?
            </h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              We continuously audit and improve every tool. Reach out anytime with suggestions.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/contact"
              className="px-4 py-2.5 rounded-xl bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-sm font-semibold hover:opacity-90 transition-opacity inline-flex items-center gap-1.5"
            >
              Contact Us
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
