import { DocumentUpload } from '@/components/dashboard/DocumentUpload'

export default function DocumentsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Document Translation</h1>
        <p className="text-gray-400 mt-1">Upload and translate documents preserving formatting.</p>
      </div>
      <DocumentUpload />
    </div>
  )
}