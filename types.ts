import { LucideIcon } from 'lucide-react';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  color: string;
}

declare global {
  namespace React {
    interface FormHTMLAttributes<T> {
      toolname?: string;
      tooldescription?: string;
    }
    interface InputHTMLAttributes<T> {
      toolparamdescription?: string;
    }
    interface TextareaHTMLAttributes<T> {
      toolparamdescription?: string;
    }
    interface SelectHTMLAttributes<T> {
      toolparamdescription?: string;
    }
  }
}

export interface NavItem {
  label: string;
  href: string;
}

export interface StatItem {
  value: string;
  label: string;
}