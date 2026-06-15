'use client'

import Link from 'next/link'
import { ArrowLeft, MapPin, Clock } from 'lucide-react'

const jobs = [
  {
    title: 'Senior Frontend Engineer',
    department: 'Engineering',
    location: 'Remote',
    type: 'Full-time',
  },
  {
    title: 'ML Research Scientist',
    department: 'AI Research',
    location: 'San Francisco, CA',
    type: 'Full-time',
  },
  {
    title: 'Product Designer',
    department: 'Design',
    location: 'Remote',
    type: 'Full-time',
  },
  {
    title: 'Developer Advocate',
    department: 'Developer Relations',
    location: 'London, UK',
    type: 'Full-time',
  },
  {
    title: 'Technical Writer',
    department: 'Documentation',
    location: 'Remote',
    type: 'Contract',
  },
]

export default function CareersPage() {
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
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
          Careers at LinguaAI
        </h1>
        <p className="text-xl text-gray-400">
          Help us build the future of global communication. We're a remote-first team 
          solving hard problems in AI and language.
        </p>
      </div>

      <div className="space-y-4">
        {jobs.map((job) => (
          <div key={job.title} className="p-6 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors cursor-pointer">
            <div className="flex justify-between items-start mb-3">
              <h3 className="text-xl font-semibold">{job.title}</h3>
              <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-xs">
                {job.department}
              </span>
            </div>
            <div className="flex items-center gap-4 text-sm text-gray-400">
              <span className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                {job.location}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {job.type}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 p-6 rounded-xl border border-indigo-500/30 bg-indigo-500/5">
        <h2 className="text-xl font-semibold mb-2">Don't see a role that fits?</h2>
        <p className="text-gray-400">
          We're always looking for talented people. Send your resume to{' '}
          <a href="mailto:careers@linguaai.com" className="text-indigo-400 hover:underline">
            careers@linguaai.com
          </a>
        </p>
      </div>
    </div>
  )
}