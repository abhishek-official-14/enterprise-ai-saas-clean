'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function TermsPage() {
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
        Terms of Service
      </h1>
      <p className="text-gray-400 mb-8">Last updated: June 1, 2025</p>

      <div className="prose prose-invert max-w-none space-y-6">
        <section>
          <h2>1. Acceptance of Terms</h2>
          <p>
            By accessing or using LinguaAI services, you agree to be bound by these terms. 
            If you are using the services on behalf of an organization, you represent that 
            you have the authority to bind that organization.
          </p>
        </section>

        <section>
          <h2>2. Service Description</h2>
          <p>
            LinguaAI provides AI-powered language translation, speech processing, and 
            localization services via API and web interface. We reserve the right to modify 
            or discontinue services with reasonable notice.
          </p>
        </section>

        <section>
          <h2>3. User Obligations</h2>
          <ul>
            <li>You must not use the service for any illegal purpose</li>
            <li>You are responsible for maintaining API key security</li>
            <li>You must comply with rate limits and usage restrictions</li>
            <li>You retain all rights to content you submit</li>
          </ul>
        </section>

        <section>
          <h2>4. Limitation of Liability</h2>
          <p>
            LinguaAI is provided "as is" without warranties of any kind. We are not liable 
            for any damages arising from the use of our services. Our total liability is 
            limited to the amount paid for services in the past 12 months.
          </p>
        </section>
      </div>
    </div>
  )
}