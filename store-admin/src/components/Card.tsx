import type { ReactNode } from 'react';

export default function Card({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <div className="box">
      {title && <p className="font-bold mb-4">{title}</p>}
      {children}
    </div>
  );
}