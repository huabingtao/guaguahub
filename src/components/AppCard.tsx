"use client";

import { AppConfig } from "@/config/site";
import { motion } from "framer-motion";
import { Calculator, ArrowUpRight } from "lucide-react";
import * as LucideIcons from "lucide-react";

interface AppCardProps {
  app: AppConfig;
}

export function AppCard({ app }: AppCardProps) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const Icon = (LucideIcons as any)[app.icon] || Calculator;

  return (
    <motion.a
      href={app.url}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -5 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="group relative flex flex-col glass rounded-3xl p-6 hover:shadow-2xl hover:shadow-primary/5 overflow-hidden"
    >
      <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
        <ArrowUpRight className="w-5 h-5 text-muted-foreground" />
      </div>
      
      <div className="mb-4 flex items-center justify-between">
        <div className="p-3 rounded-2xl bg-foreground/5 text-foreground group-hover:bg-foreground group-hover:text-background transition-colors duration-300">
          <Icon className="w-6 h-6" />
        </div>
        {app.isNew && (
          <span className="px-2 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider">
            New
          </span>
        )}
      </div>

      <div className="flex-1">
        <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">
          {app.name}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
          {app.description}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-foreground/5 flex items-center justify-between">
        <span className="text-xs font-medium text-muted-foreground uppercase tracking-widest">
          {app.category}
        </span>
        <div className="text-xs font-bold group-hover:translate-x-1 transition-transform">
          打开应用 →
        </div>
      </div>
    </motion.a>
  );
}
