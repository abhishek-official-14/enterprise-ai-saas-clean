'use client'

import Link from 'next/link'
import { ArrowLeft, Shield, Lock, Key, Server, Eye } from 'lucide-react'

export default function SecurityPage() {
  const securityFeatures = [
    {
      icon: Lock,
      title: 'Encryption',
      description: 'AES-256 encryption at rest and TLS 1.3 in transit. All data is encrypted end-to-end.'
    },
    {
      icon: Shield,
      title: 'Compliance',
      description: 'SOC 2 Type II certified, GDPR compliant, HIPAA ready. Regular third-party audits.'
    },
    {
      icon: Key,
      title: 'Access Control',
      description: 'Role-based access control, SSO, MFA, and API key management with rotation policies.'
    },
    {
      icon: Server,
      title: 'Infrastructure',
      description: 'ISO 27001 certified data centers, DDoS protection, and 99.9% uptime SLA.'
    },
    {
      icon: Eye,
      title: 'Monitoring',
      description: '24/7 security monitoring, intrusion detection, and real-time threat response.'
    }
  ]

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
        Security
      </h1>
      <p className="text-xl text-gray-400 mb-12">
        Enterprise-grade security is built into every layer of LinguaAI.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {securityFeatures.map((feature) => (
          <div key={feature.title} className="p-6 rounded-xl border border-white/10 bg-white/5">
            <feature.icon className="h-8 w-8 text-indigo-400 mb-4" />
            <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
            <p className="text-gray-400 text-sm">{feature.description}</p>
          </div>
        ))}
      </div>

      <div className="p-6 rounded-xl border border-white/10 bg-white/5">
        <h2 className="text-xl font-semibold mb-4">Report a Vulnerability</h2>
        <p className="text-gray-400 mb-4">
          We take security seriously. If you discover a vulnerability, please email us at{' '}
          <a href="mailto:security@linguaai.com" className="text-indigo-400 hover:underline">
            security@linguaai.com
          </a>
        </p>
        <p className="text-gray-500 text-sm">
          We respond within 24 hours and maintain a bug bounty program for eligible reports.
        </p>
      </div>
    </div>
  )
}