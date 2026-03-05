'use client';
import React, { useEffect } from 'react';
interface Props {
  slot: string;
  format?: string;
}

export default function AdBanner({ slot, format = 'auto' }: Props) {
  useEffect(() => {
    try {
      (window as any).adsbygoogle?.push({});
    } catch (e) {}
  }, []);

  return (
    <ins
      className="adsbygoogle"
      style={{ display: 'block' }}
      data-ad-client="ca-pub-XXXXXXXXXX"
      data-ad-slot={slot}
      data-ad-format={format}
      data-full-width-responsive="true"
    />
  );
}