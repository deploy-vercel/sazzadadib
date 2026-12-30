// app/opengraph-image.tsx
// The share image for every page that does not have its own: the hero in one frame.

import { ImageResponse } from 'next/og';
import { getCareerAxis } from '@/lib/career';
import { siteConfig } from '@/lib/config/site';
import { shareColors, shareFonts, sharePicture, shareSize, shareSplit } from '@/lib/shareImage';
import { today } from '@/lib/time';

export const alt = `${siteConfig.displayName} ${siteConfig.headline.join(' ')}`;
export const size = shareSize;
export const contentType = 'image/png';

const MARGIN = 48;
const PORTRAIT = 580;

export default async function Image() {
  const { study, roles } = getCareerAxis(today());
  const place = (at: number) => MARGIN + at * (shareSplit - MARGIN);

  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          width: '100%',
          height: '100%',
          backgroundColor: shareColors.paper,
          color: shareColors.ink,
          fontFamily: 'Anek Latin',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: shareSplit,
            top: 0,
            width: shareSize.width - shareSplit,
            height: shareSize.height,
            display: 'flex',
            overflow: 'hidden',
            backgroundColor: shareColors.now,
          }}
        >
          <img
            src={await sharePicture('/portrait.webp', PORTRAIT, PORTRAIT)}
            width={PORTRAIT}
            height={PORTRAIT}
            style={{ position: 'absolute', left: -14, bottom: 0 }}
          />
          <div style={{ position: 'absolute', left: 26, top: 40, fontSize: 25 }}>{siteConfig.role}</div>
        </div>

        <div
          style={{
            position: 'absolute',
            left: MARGIN - 3,
            top: 42,
            display: 'flex',
            flexDirection: 'column',
            fontSize: 74,
            fontWeight: 600,
            lineHeight: 0.96,
            letterSpacing: -2.7,
          }}
        >
          {[siteConfig.displayName, ...siteConfig.headline].map((line) => (
            <div key={line}>{line}</div>
          ))}
        </div>

        <div
          style={{
            position: 'absolute',
            left: MARGIN,
            top: 432,
            width: place(study.to) - MARGIN,
            height: 38,
            display: 'flex',
            alignItems: 'center',
            paddingLeft: 12,
            backgroundColor: shareColors.well,
            fontSize: 21,
          }}
        >
          {study.detail}
        </div>
        {roles.map((role, index) => (
          <div
            key={role.id}
            style={{
              position: 'absolute',
              left: 0,
              top: 476 + index * 44,
              width: shareSplit,
              height: 38,
              display: 'flex',
              justifyContent: 'flex-end',
              alignItems: 'center',
              fontSize: 21,
            }}
          >
            <div style={{ marginRight: 12 }}>{`${role.title}, ${role.detail}`}</div>
            <div
              style={{
                width: place(role.to) - place(role.from) + 1,
                height: '100%',
                backgroundColor: shareColors.now,
              }}
            />
          </div>
        ))}
      </div>
    ),
    { ...shareSize, fonts: await shareFonts() }
  );
}
