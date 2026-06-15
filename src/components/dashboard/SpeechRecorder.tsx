'use client'
import { useState, useRef } from 'react'
import { GlassCard } from '@/components/shared/GlassCard'
import { Mic, Square, Play, Pause } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'

export const SpeechRecorder = () => {
  const [isRecording, setIsRecording] = useState(false)
  const [audioUrl, setAudioUrl] = useState<string | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  const startRecording = () => {
    setIsRecording(true)
    // Mock recording simulation
    setTimeout(() => {
      setIsRecording(false)
      setAudioUrl('/mock-audio.mp3') // placeholder
    }, 3000)
  }

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <GlassCard>
        <h3 className="text-lg font-semibold mb-6">Voice Recording</h3>
        <div className="flex flex-col items-center gap-6">
          <motion.div
            animate={isRecording ? { scale: [1, 1.1, 1] } : {}}
            transition={{ repeat: Infinity, duration: 1 }}
          >
            <Button
              size="lg"
              className={`h-20 w-20 rounded-full ${isRecording ? 'bg-red-500' : 'bg-indigo-600'}`}
              onClick={isRecording ? () => setIsRecording(false) : startRecording}
            >
              {isRecording ? <Square className="h-8 w-8" /> : <Mic className="h-8 w-8" />}
            </Button>
          </motion.div>
          <p className="text-sm text-gray-400">
            {isRecording ? 'Recording...' : 'Tap to record'}
          </p>
        </div>
      </GlassCard>

      <GlassCard>
        <h3 className="text-lg font-semibold mb-6">Audio Player</h3>
        {audioUrl ? (
          <div className="space-y-4">
            <audio ref={audioRef} src={audioUrl} onEnded={() => setIsPlaying(false)} />
            <div className="flex items-center gap-4">
              <Button onClick={togglePlay} variant="outline" size="icon">
                {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
              </Button>
              <div className="flex-1 h-2 bg-white/10 rounded-full">
                <div className="h-2 w-3/4 bg-indigo-500 rounded-full" />
              </div>
              <span className="text-sm">1:23</span>
            </div>
            <div className="p-4 bg-white/5 rounded-lg text-sm text-gray-300">
              Transcript: This is a mock transcription result.
            </div>
          </div>
        ) : (
          <p className="text-gray-500 italic">No audio recorded yet.</p>
        )}
      </GlassCard>
    </div>
  )
}