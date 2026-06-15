'use client'

import Link from 'next/link'
import { ArrowLeft, Calendar, User } from 'lucide-react'

const blogPosts = [
  {
    title: 'The Future of Neural Machine Translation in 2025',
    excerpt: 'Exploring how transformer models are revolutionizing enterprise translation workflows.',
    author: 'Sarah Chen',
    date: '2025-06-10',
    category: 'AI & ML',
    readTime: '5 min read'
  },
  {
    title: 'How We Achieved 99.9% Uptime with Global Infrastructure',
    excerpt: 'Behind the scenes of our distributed systems architecture across 15 regions.',
    author: 'Marcus Johansson',
    date: '2025-06-08',
    category: 'Engineering',
    readTime: '8 min read'
  },
  {
    title: 'Best Practices for Website Localization',
    excerpt: 'A comprehensive guide to translating your SaaS platform for international markets.',
    author: 'Elena Rodriguez',
    date: '2025-06-05',
    category: 'Product',
    readTime: '6 min read'
  },
  {
    title: 'Introducing Custom Voice Cloning for Text-to-Speech',
    excerpt: 'Create natural-sounding branded voices for your applications.',
    author: 'Alex Morgan',
    date: '2025-06-01',
    category: 'Product',
    readTime: '4 min read'
  },
]

export default function BlogPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <Link 
        href="/" 
        className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition-colors"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Home
      </Link>

      <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
        Blog
      </h1>
      <p className="text-xl text-gray-400 mb-12">
        Insights on AI, language technology, and building global products.
      </p>

      <div className="space-y-8">
        {blogPosts.map((post) => (
          <article key={post.title} className="p-6 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors">
            <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
              <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-xs">
                {post.category}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                {post.date}
              </span>
              <span className="flex items-center gap-1">
                <User className="h-3 w-3" />
                {post.author}
              </span>
              <span>{post.readTime}</span>
            </div>
            <h2 className="text-2xl font-bold mb-2 hover:text-indigo-400 transition-colors">
              <Link href="#">{post.title}</Link>
            </h2>
            <p className="text-gray-400">{post.excerpt}</p>
          </article>
        ))}
      </div>
    </div>
  )
}