"use client";

import { motion } from "framer-motion";
import { Quote, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Message } from "@/lib/types";
import { useEffect, useState } from "react";
import { getMessages } from "@/lib/api";

interface Props {
  messages: Message[];
}

export function MessageSection({messages}:Props) {
  // const [messages, setMessages] = useState<Message[]>([])
  const message = messages[0];
  if (!messages) return null;
// useEffect(()=>{
//  getMessages().then((messages)=>{
//   setMessages(messages)
//  })
// },[])
  return (
    <section
      id="message"
      className="py-20 lg:py-28 bg-white relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-light-primary/50 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full -translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl px-4 mx-auto sm:px-6 lg:px-8 relative">
        <div className="grid gap-12 lg:gap-20 lg:grid-cols-2 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative group">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-primary/10">
                <Image
                  src={
                    message?.image ||
                    "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=80"
                  }
                  alt={message?.staff_name || "Image"}
                  width={600}
                  height={500}
                  className="w-full h-[500px] object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/60 via-transparent to-transparent" />
              </div>

              <div className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-xl p-5 border border-gray-100 max-w-[220px]">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                    <Quote size={18} className="text-accent" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-primary">
                      {message?.tenure}
                    </p>
                    <p className="text-[10px] text-text-muted">
                      Serving the Province
                    </p>
                  </div>
                </div>
              </div>

              <div className="absolute -top-4 -left-4 w-full h-full rounded-2xl border-2 border-accent/20 -z-10" />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="space-y-8"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-[2px] bg-accent" />
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-accent">
                Leadership
              </span>
            </div>

            <h2 className="font-display text-3xl font-bold text-primary sm:text-4xl lg:text-5xl leading-tight">
              {message?.title}
            </h2>

            <div className="relative pl-6 border-l-2 border-accent/30">
              <p className="text-gray-600 leading-relaxed text-base lg:text-lg italic">
                &ldquo;{message?.content}&rdquo;
              </p>
            </div>

            <div className="pt-6 border-t border-gray-100">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h4 className="text-lg font-bold text-primary">
                    {message?.staff_name}
                  </h4>
                  <p className="text-sm text-text-muted">
                    {message?.designation}
                  </p>
                </div>
                <Link
                  href="/messages"
                  className="group inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-primary bg-primary/5 rounded-xl transition-all hover:bg-primary hover:text-white"
                >
                  Past Messages
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
