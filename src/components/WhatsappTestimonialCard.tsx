import { CheckCheck } from 'lucide-react'
import type { TestimonialItem } from '../config/content'

export function WhatsappTestimonialCard({ item }: { item: TestimonialItem }) {
  const initials = item.name
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0])
    .join('')

  return (
    <div className="wa-card">
      <div className="wa-header">
        <div className="wa-avatar" aria-hidden="true">
          {initials}
        </div>
        <div className="wa-person">
          <strong>{item.name}</strong>
          <span>{item.role}</span>
        </div>
      </div>

      <div className="wa-chat-body">
        <div className="wa-day-marker">Hoje</div>
        {item.messages.map((msg, idx) => (
          <div className="wa-bubble" key={idx}>
            <p>{msg}</p>
            <div className="wa-meta">
              <span>{item.time}</span>
              <CheckCheck size={14} aria-hidden="true" />
            </div>
          </div>
        ))}
      </div>

      <div className="wa-footer-note">{item.highlight}</div>
    </div>
  )
}
