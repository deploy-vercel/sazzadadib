// app/projects/[id]/opengraph-image.tsx

import { ImageResponse } from 'next/og';
import { hasTypeCover } from '@/components/projects/ProjectCover';
import { siteConfig } from '@/lib/config/site';
import { getProject, projectsData } from '@/lib/data/projects';
import { getProjectCover } from '@/lib/projectImages';
import { shareColors, shareFonts, ShareMark, sharePicture, shareSize, shareSplit } from '@/lib/shareImage';

export const alt = `A project by ${siteConfig.displayName}`;
export const size = shareSize;
export const contentType = 'image/png';

const FIELD = shareSize.width - shareSplit;

export const dynamicParams = false;

export function generateStaticParams() {
  return projectsData.map(({ id }) => ({ id }));
}

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = getProject(id);
  // Projects without an interface to show lead with their main result instead
  const cover = hasTypeCover(id) ? undefined : getProjectCover(id);
  const result = project?.results?.[0];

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
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            width: shareSplit,
            padding: 48,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', fontSize: 28, fontWeight: 600 }}>
            <ShareMark size={40} />
            <div style={{ marginLeft: 16 }}>{siteConfig.shortName}</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ marginLeft: -3, fontSize: 92, fontWeight: 600, lineHeight: 0.94, letterSpacing: -3.4 }}>
              {project?.title}
            </div>
            <div style={{ marginTop: 18, fontSize: 33, lineHeight: 1.2, color: shareColors.soft }}>
              {project?.subtitle}
            </div>
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            width: FIELD,
            backgroundColor: shareColors.now,
          }}
        >
          {cover ? (
            <img
              src={await sharePicture(cover.src, FIELD, shareSize.height, cover.focus)}
              width={FIELD}
              height={shareSize.height}
            />
          ) : (
            result && (
              <div style={{ display: 'flex', flexDirection: 'column', padding: 48 }}>
                <div style={{ marginLeft: -8, fontSize: 170, fontWeight: 600, lineHeight: 0.9, letterSpacing: -8 }}>
                  {result.value}
                </div>
                <div style={{ marginTop: 18, fontSize: 33, lineHeight: 1.2 }}>{result.label}</div>
              </div>
            )
          )}
        </div>
      </div>
    ),
    { ...shareSize, fonts: await shareFonts() }
  );
}
