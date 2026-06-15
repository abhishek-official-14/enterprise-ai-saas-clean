import { SpeechRecorder } from '@/components/dashboard/SpeechRecorder'

export default function SpeechPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Speech AI</h1>
        <p className="text-gray-400 mt-1">Record, transcribe, and generate speech.</p>
      </div>
      <SpeechRecorder />
    </div>
  )
}