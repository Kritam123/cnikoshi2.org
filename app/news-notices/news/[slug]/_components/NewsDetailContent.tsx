"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, Tag, User, Share2 } from "lucide-react";
import { RecentUpdatesSidebar } from "@/components/ui/RecentUpdatesSidebar";
import type { NewsNoticeItem } from "@/lib/types";
import defaultNewsImg from "@/public/news.png";

interface Props {
  item: NewsNoticeItem;
  recentItems: NewsNoticeItem[];
}

export function NewsDetailContent({ item, recentItems }: Props) {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-light-primary/30 to-transparent pointer-events-none" />

      <div className="max-w-7xl px-4 mx-auto sm:px-6 lg:px-8 relative">
        {/* Back link */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-10"
        >
          <Link
            href="/news-notices"
            className="inline-flex items-center gap-2 text-sm font-semibold text-text-muted hover:text-primary transition-colors group"
          >
            <ArrowLeft
              size={15}
              className="transition-transform group-hover:-translate-x-1"
            />
            Back to News & Notices
          </Link>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_360px] gap-12 items-start">
          {/* Main content */}
          <div>
            {/* Hero image */}
            {item.image && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="mb-8 rounded-2xl overflow-hidden shadow-2xl"
              >
                <Image
                  src={item.image || defaultNewsImg}
                  alt={item.title}
                  width={1200}
                  height={600}
                  className="w-full h-[400px] object-cover"
                />
              </motion.div>
            )}

            {/* Metadata */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="flex items-center gap-4 flex-wrap mb-6"
            >
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-primary bg-primary/10 rounded-lg border border-primary/20">
                <Tag size={12} />
                {item.category}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-text-muted">
                <Calendar size={12} />
                {item.date}
              </span>
              <button className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-text-muted hover:text-primary transition-colors">
                <Share2 size={12} />
                Share
              </button>
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="font-display text-3xl font-bold text-primary sm:text-4xl lg:text-5xl leading-tight mb-6"
            >
              {item.title}
            </motion.h1>

            {/* Lead/Summary */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="text-lg text-gray-600 leading-relaxed mb-8 font-medium border-l-4 border-accent/30 pl-6"
            >
              {item.summary}
            </motion.p>

            {/* Article body */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="prose prose-lg max-w-none"
            >
              {/* In production, this would be rich text content from your CMS/API */}
              <p className="text-gray-600 leading-relaxed">
                Over 500 industry leaders, policymakers, and entrepreneurs
                gathered at the Regional Industrial Summit 2025, marking one of
                the most significant industrial conferences in Koshi Province's
                recent history. The three-day event brought together
                stakeholders from across Nepal's eastern region to discuss
                sustainable industrial development strategies and explore
                cross-border trade opportunities.
              </p>

              <h2 className="text-2xl font-bold text-primary mt-8 mb-4">
                Key Highlights
              </h2>
              <p className="text-gray-600 leading-relaxed">
                The summit featured panel discussions on digital transformation
                in manufacturing, export promotion strategies, and
                infrastructure development needs. Provincial Chief Minister
                inaugurated the event, emphasizing the government's commitment
                to creating a business-friendly environment in Koshi Province.
              </p>

              <p className="text-gray-600 leading-relaxed">
                Notable speakers included representatives from the Ministry of
                Industry, Commerce and Supplies, FNCCI, Nepal Rastra Bank, and
                successful entrepreneurs who shared their experiences in scaling
                industrial operations. The summit also hosted B2B matchmaking
                sessions, connecting over 200 businesses with potential partners
                and investors.
              </p>

              <h2 className="text-2xl font-bold text-primary mt-8 mb-4">
                Focus on Sustainability
              </h2>
              <p className="text-gray-600 leading-relaxed">
                A major theme throughout the summit was sustainable industrial
                practices. Experts presented case studies on renewable energy
                adoption, waste management innovations, and circular economy
                models that are proving successful in the region. CNI Koshi
                Province announced new sustainability benchmarks for member
                industries, along with support programs to help businesses
                transition to greener operations.
              </p>

              <p className="text-gray-600 leading-relaxed">
                The summit concluded with the signing of multiple memorandums of
                understanding between industries, research institutions, and
                government bodies, laying the groundwork for collaborative
                industrial development in the coming years.
              </p>
            </motion.div>

            {/* Tags/Categories */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="mt-12 pt-8 border-t border-gray-100"
            >
              <p className="text-sm font-semibold text-text-muted mb-3">
                Related Topics
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  "Industrial Development",
                  "Summit 2025",
                  "Sustainability",
                  "Trade",
                  "Koshi Province",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 text-xs font-medium bg-gray-100 text-gray-700 rounded-lg hover:bg-primary/10 hover:text-primary transition-colors cursor-pointer"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Back link bottom */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="mt-8"
            >
              <Link
                href="/news-notices"
                className="group inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-primary bg-primary/5 rounded-xl transition-all hover:bg-primary hover:text-white"
              >
                <ArrowLeft
                  size={15}
                  className="transition-transform group-hover:-translate-x-1"
                />
                View All News & Notices
              </Link>
            </motion.div>
          </div>

          {/* Sidebar */}
          <RecentUpdatesSidebar
            items={recentItems}
            title="Recent News"
            currentItemId={item.id}
          />
        </div>
      </div>
    </section>
  );
}
