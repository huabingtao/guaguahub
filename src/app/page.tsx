"use client";

import { useState } from "react";
import { Header } from "@/components/Header";
import { CategoryPills } from "@/components/CategoryPills";
import { AppCard } from "@/components/AppCard";
import { MY_APPS, Category } from "@/config/site";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("全部");

  const filteredApps = selectedCategory === "全部"
    ? MY_APPS
    : MY_APPS.filter(app => app.category === selectedCategory);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-12 max-w-6xl">
        {/* Hero Section */}
        <section className="mb-16 space-y-4 text-center md:text-left">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-extrabold tracking-tight"
          >
            欢迎来到我的 <span className="text-primary">应用仓库</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl"
          >
            这里展示了我平时开发的一些小应用和工具。每个应用都致力于解决具体问题或提供便捷体验。
          </motion.p>
        </section>

        {/* Categories Section */}
        <section className="mb-10 sticky top-16 z-40 py-4 glass-none bg-transparent">
          <CategoryPills 
            selectedCategory={selectedCategory} 
            onSelectCategory={setSelectedCategory} 
          />
        </section>

        {/* Apps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredApps.map((app) => (
              <AppCard key={app.id} app={app} />
            ))}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {filteredApps.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 glass rounded-3xl"
          >
            <p className="text-muted-foreground">该分类下暂无应用，敬请期待...</p>
          </motion.div>
        )}
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-foreground/5 mt-20">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} GuaGua. Built with Next.js & Tailwind CSS.</p>
        </div>
      </footer>
    </div>
  );
}
