'use client'

import Link from 'next/link'
import { ArrowLeft, FileText, Download, Lock } from 'lucide-react'

export default function DocumentTranslationPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <Link 
        href="/" 
        className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition-colors"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Home
      </Link>

      <div className="mb-12">
        <div className="inline-flex items-center justify-center p-3 bg-emerald-500/10 rounded-lg mb-6">
          <FileText className="h-8 w-8 text-emerald-400" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
          Document Translation
        </h1>
        <p className="text-xl text-gray-400 leading-relaxed">
          Translate entire documents while preserving formatting, layout, and structure. 
          Support for 20+ file formats with enterprise-grade security.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {[
          {
            icon: FileText,
            title: 'Format Preservation',
            description: 'Maintain original formatting for DOCX, PDF, PPTX and more.'
          },
          {
            icon: Download,
            title: 'Batch Processing',
            description: 'Upload and translate multiple documents simultaneously.'
          },
          {
            icon: Lock,
            title: 'Secure Processing',
            description: 'All documents encrypted at rest and in transit.'
          }
        ].map((feature) => (
          <div key={feature.title} className="p-6 rounded-xl border border-white/10 bg-white/5">
            <feature.icon className="h-6 w-6 text-emerald-400 mb-4" />
            <h3 className="font-semibold mb-2">{feature.title}</h3>
            <p className="text-gray-400 text-sm">{feature.description}</p>
          </div>
        ))}
      </div>

      <div className="prose prose-invert max-w-none">
        <h2>Supported Formats</h2>
        <ul>
          <li>Microsoft Office: DOCX, PPTX, XLSX</li>
          <li>Open Document: ODT, ODP, ODS</li>
          <li>PDF documents</li>
          <li>HTML and XML files</li>
          <li>Plain text and Markdown</li>
          <li>Subtitle files: SRT, VTT</li>
        </ul>

        <h2>How It Works</h2>
        <ol>
          <li>Upload your document through the dashboard or API</li>
          <li>Select source and target languages</li>
          <li>Our AI processes the document while maintaining formatting</li>
          <li>Download the translated document in the same format</li>
        </ol>
      </div>
    </div>
  )
}