'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function PrivacyPage() {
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
        Privacy Policy
      </h1>
      <p className="text-gray-400 mb-8">Last updated: June 1, 2025</p>

      <div className="prose prose-invert max-w-none space-y-6">
        <section>
          <h2>1. Information We Collect</h2>
          <p>We collect information you provide directly, including:</p>
          <ul>
            <li>Account information (name, email, company)</li>
            <li>Usage data (API calls, features used)</li>
            <li>Content you submit for translation</li>
            <li>Payment information (processed securely via Stripe)</li>
          </ul>
        </section>

        <section>
          <h2>2. How We Use Your Information</h2>
          <p>Your data is used solely to:</p>
          <ul>
            <li>Provide and improve our translation services</li>
            <li>Process payments and send invoices</li>
            <li>Send product updates and security alerts</li>
            <li>Comply with legal obligations</li>
          </ul>
        </section>

        <section>
          <h2>3. Data Security</h2>
          <p>
            We implement enterprise-grade security measures including encryption at rest and 
            in transit, regular security audits, and SOC 2 Type II compliance. We never use 
            your content for model training without explicit permission.
          </p>
        </section>

        <section>
          <h2>4. Data Retention</h2>
          <p>
            Translation content is retained for 30 days by default. You can configure shorter 
            retention periods or request immediate deletion. Account data is retained while 
            your account is active.
          </p>
        </section>
      </div>
    </div>
  )
}