import React from 'react';

type Props = React.HTMLAttributes<HTMLDivElement> & {
  children: React.ReactNode;
  className?: string;
};

export default function Card({ children, className = '', ...rest }: Props) {
  return (
    <div {...rest} className={`card ${className}`.trim()}>
      {children}
    </div>
  );
}
