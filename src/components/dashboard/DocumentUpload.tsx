'use client'
import { useState } from 'react'
import { GlassCard } from '@/components/shared/GlassCard'
import { Upload, File, CheckCircle, XCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'

export const DocumentUpload = () => {
  const [uploading, setUploading] = useState(false)
  const [files, setFiles] = useState<{ name: string; status: 'uploading' | 'done' | 'error' }[]>([])

  const handleUpload = () => {
    setUploading(true)
    setTimeout(() => {
      setFiles([...files, { name: `document_${files.length + 1}.pdf`, status: 'done' }])
      setUploading(false)
    }, 2000)
  }

  return (
    <div className="space-y-6">
      <GlassCard>
        <div className="border-2 border-dashed border-white/10 rounded-xl p-12 text-center">
          <Upload className="mx-auto h-10 w-10 text-gray-400 mb-4" />
          <p className="text-lg font-medium mb-2">Drag & drop files here</p>
          <p className="text-sm text-gray-500 mb-4">or</p>
          <Button onClick={handleUpload} disabled={uploading}>
            {uploading ? 'Uploading...' : 'Browse Files'}
          </Button>
        </div>
      </GlassCard>

      {files.length > 0 && (
        <GlassCard>
          <h3 className="font-semibold mb-4">Uploaded Files</h3>
          <div className="space-y-3">
            {files.map((file, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center justify-between p-3 bg-white/5 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <File className="h-5 w-5 text-indigo-400" />
                  <span>{file.name}</span>
                </div>
                {file.status === 'done' ? (
                  <CheckCircle className="h-5 w-5 text-emerald-400" />
                ) : (
                  <XCircle className="h-5 w-5 text-red-400" />
                )}
              </motion.div>
            ))}
          </div>
        </GlassCard>
      )}
    </div>
  )
}