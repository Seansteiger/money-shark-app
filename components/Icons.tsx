import React from 'react';

interface IconProps {
  className?: string;
}

const baseProps = {
  fill: 'none',
  stroke: 'currentColor',
  viewBox: '0 0 24 24',
  'aria-hidden': true as const,
};

export const AppIcons = {
  Calendar: ({ className = 'w-4 h-4' }: IconProps) => (
    <svg {...baseProps} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
  Banknote: ({ className = 'w-4 h-4' }: IconProps) => (
    <svg {...baseProps} className={className}>
      <rect x="2" y="6" width="20" height="12" rx="2" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="12" r="2.5" strokeWidth={2} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 12h.01M18 12h.01" />
    </svg>
  ),
  Plus: ({ className = 'w-4 h-4' }: IconProps) => (
    <svg {...baseProps} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
    </svg>
  ),
  ArrowDownLeft: ({ className = 'w-4 h-4' }: IconProps) => (
    <svg {...baseProps} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
    </svg>
  ),
  Scale: ({ className = 'w-4 h-4' }: IconProps) => (
    <svg {...baseProps} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v18m-7-4l3-7 3 7a3 3 0 01-6 0zm11 0l3-7 3 7a3 3 0 01-6 0zM4 7h16" />
    </svg>
  ),
  FileText: ({ className = 'w-4 h-4' }: IconProps) => (
    <svg {...baseProps} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  ),
  Clipboard: ({ className = 'w-4 h-4' }: IconProps) => (
    <svg {...baseProps} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
    </svg>
  ),
  BarChart: ({ className = 'w-4 h-4' }: IconProps) => (
    <svg {...baseProps} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  ),
  Search: ({ className = 'w-4 h-4' }: IconProps) => (
    <svg {...baseProps} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  ),
  Tag: ({ className = 'w-4 h-4' }: IconProps) => (
    <svg {...baseProps} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
    </svg>
  ),
  FolderOpen: ({ className = 'w-4 h-4' }: IconProps) => (
    <svg {...baseProps} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 19a2 2 0 01-2-2V7a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1M5 19h14a2 2 0 002-2v-5a2 2 0 00-2-2H9a2 2 0 00-2 2v5a2 2 0 01-2 2z" />
    </svg>
  ),
  X: ({ className = 'w-4 h-4' }: IconProps) => (
    <svg {...baseProps} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  ),
  Check: ({ className = 'w-4 h-4' }: IconProps) => (
    <svg {...baseProps} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
    </svg>
  ),
  CheckCircle: ({ className = 'w-4 h-4' }: IconProps) => (
    <svg {...baseProps} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  ShieldCheck: ({ className = 'w-4 h-4' }: IconProps) => (
    <svg {...baseProps} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  ),
  Lock: ({ className = 'w-4 h-4' }: IconProps) => (
    <svg {...baseProps} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    </svg>
  ),
  Bell: ({ className = 'w-4 h-4' }: IconProps) => (
    <svg {...baseProps} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
    </svg>
  ),
  Users: ({ className = 'w-4 h-4' }: IconProps) => (
    <svg {...baseProps} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  ),
  User: ({ className = 'w-4 h-4' }: IconProps) => (
    <svg {...baseProps} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  ),
  HalfCircle: ({ className = 'w-4 h-4' }: IconProps) => (
    <svg {...baseProps} className={className}>
      <circle cx="12" cy="12" r="9" strokeWidth={2} />
      <path d="M12 3a9 9 0 000 18V3z" fill="currentColor" stroke="none" />
    </svg>
  ),
  Pencil: ({ className = 'w-4 h-4' }: IconProps) => (
    <svg {...baseProps} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
    </svg>
  ),
  Lightbulb: ({ className = 'w-4 h-4' }: IconProps) => (
    <svg {...baseProps} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
  ),
  TrendingUp: ({ className = 'w-4 h-4' }: IconProps) => (
    <svg {...baseProps} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
  ),
  Mail: ({ className = 'w-4 h-4' }: IconProps) => (
    <svg {...baseProps} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  Zap: ({ className = 'w-4 h-4' }: IconProps) => (
    <svg {...baseProps} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  Share: ({ className = 'w-4 h-4' }: IconProps) => (
    <svg {...baseProps} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
    </svg>
  ),
  ArrowUpDown: ({ className = 'w-4 h-4' }: IconProps) => (
    <svg {...baseProps} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
    </svg>
  ),
  Car: ({ className = 'w-4 h-4' }: IconProps) => (
    <svg {...baseProps} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l1.5-5A2 2 0 018.4 6.5h7.2a2 2 0 011.9 1.5L19 13m-14 0v5a1 1 0 001 1h1a1 1 0 001-1v-1h8v1a1 1 0 001 1h1a1 1 0 001-1v-5m-14 0h14M7.5 16h.01M16.5 16h.01" />
    </svg>
  ),
  Smartphone: ({ className = 'w-4 h-4' }: IconProps) => (
    <svg {...baseProps} className={className}>
      <rect x="7" y="2" width="10" height="20" rx="2" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01" />
    </svg>
  ),
  Landmark: ({ className = 'w-4 h-4' }: IconProps) => (
    <svg {...baseProps} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11m16-11v11M8 14v3m4-3v3m4-3v3" />
    </svg>
  ),
  Megaphone: ({ className = 'w-4 h-4' }: IconProps) => (
    <svg {...baseProps} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
    </svg>
  ),
};

export const CategoryIcon: React.FC<{ category: string; className?: string }> = ({
  category,
  className = 'w-4 h-4',
}) => {
  switch (category) {
    case 'TRANSPORT':
      return <AppIcons.Car className={className} />;
    case 'AIRTIME':
      return <AppIcons.Smartphone className={className} />;
    case 'ADMIN':
      return <AppIcons.Clipboard className={className} />;
    case 'BANK_FEES':
      return <AppIcons.Landmark className={className} />;
    case 'LEGAL':
      return <AppIcons.Scale className={className} />;
    case 'MARKETING':
      return <AppIcons.Megaphone className={className} />;
    default:
      return <AppIcons.Tag className={className} />;
  }
};
