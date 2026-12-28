import { ImageResponse } from 'next/og';
import { profile } from '@/content/profile';

export const alt = `${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 80,
          background: '#101817',
          color: '#e7eeec',
        }}
      >
        <div style={{ fontSize: 34, color: '#74cdc1' }}>{profile.name}</div>
        <div style={{ fontSize: 66, lineHeight: 1.15, letterSpacing: -2 }}>{profile.headline}</div>
        <div style={{ fontSize: 30, color: '#a3b5b2' }}>{profile.role}</div>
      </div>
    ),
    size,
  );
}
