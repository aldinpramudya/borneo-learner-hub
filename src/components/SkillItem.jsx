import { CheckCircle2 } from 'lucide-react'

export default function SkillItem({ text }) {
  return (
    <li className="flex items-start gap-2.5">
      <CheckCircle2 className="w-5 h-5 text-white shrink-0 mt-0.5" />
      <span className="text-sm text-green-50 leading-relaxed">{text}</span>
    </li>
  )
}