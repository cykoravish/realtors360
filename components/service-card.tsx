'use client'

import { ChevronRight } from 'lucide-react'
import Link from 'next/link'

interface ServiceCardProps {
  service: {
    name: string
    description: string
    icon?: string
  }
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <div className="group p-8 bg-card border border-border rounded-xl hover:border-primary hover:shadow-lg transition-all duration-200">
      <div className="flex gap-4">
        {service.icon && (
          <div className="text-4xl flex-shrink-0">{service.icon}</div>
        )}
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
            {service.name}
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            {service.description}
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1 text-primary font-medium hover:gap-2 transition-all"
          >
            Learn More
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  )
}
