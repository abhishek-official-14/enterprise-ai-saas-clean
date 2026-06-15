'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function GDPRPage() {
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
        GDPR Compliance
      </h1>
      <p className="text-gray-400 mb-8">Last updated: June 1, 2025</p>

      <div className="prose prose-invert max-w-none space-y-6">
        <section>
          <h2>Our Commitment to GDPR</h2>
          <p>
            LinguaAI is fully committed to complying with the General Data Protection 
            Regulation (GDPR). We have implemented comprehensive data protection measures 
            to ensure the rights of EU citizens are respected.
          </p>
        </section>

        <section>
          <h2>Data Processing Agreement</h2>
          <p>
            We offer a Data Processing Agreement (DPA) to all customers. This agreement 
            outlines our responsibilities as a data processor and your rights as a data 
            controller.
          </p>
        </section>

        <section>
          <h2>Your Rights Under GDPR</h2>
          <ul>
            <li><strong>Right to Access:</strong> Request a copy of your personal data</li>
            <li><strong>Right to Rectification:</strong> Correct inaccurate data</li>
            <li><strong>Right to Erasure:</strong> Request deletion of your data</li>
            <li><strong>Right to Portability:</strong> Export your data in a standard format</li>
            <li><strong>Right to Object:</strong> Object to certain processing activities</li>
          </ul>
        </section>

        <section>
          <h2>Data Location</h2>
          <p>
            We process data in EU-based data centers (Frankfurt, Paris, Dublin) by default 
            for EU customers. Data transfers outside the EU are protected by Standard 
            Contractual Clauses.
          </p>
        </section>

        <section>
          <h2>Contact Our DPO</h2>
          <p>
            For GDPR-related inquiries, contact our Data Protection Officer at{' '}
            <a href="mailto:dpo@linguaai.com" className="text-indigo-400 hover:underline">
              dpo@linguaai.com
            </a>
          </p>
        </section>
      </div>
    </div>
  )
}