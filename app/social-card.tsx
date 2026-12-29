/* eslint-disable @next/next/no-img-element -- next/og renders the same local SVG as the page. */
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { projects, type ProjectId } from './data/evidence';
import { getDictionary, type Locale } from './i18n';

export async function socialCard(locale: Locale, id?: ProjectId) {
  const project = id && projects[id];
  const { hero, headings } = getDictionary(locale);
  const assets = join(process.cwd(), 'public');
  const [latin, japanese, drawing] = await Promise.all([
    readFile(join(assets, 'fonts/cormorant-garamond.woff')),
    readFile(join(assets, 'fonts/shippori-mincho.woff')),
    readFile(join(assets, 'art', (project ? project.art : 'fuji') + '.svg')),
  ]);
  const byline = project ? hero.name : locale === 'ja' ? 'Yuki Tadokoro' : 'React  /  TypeScript';
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 80px',
        background: '#fffefb',
        fontFamily: 'Cormorant, Mincho',
        fontWeight: 700,
        color: '#19242f',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', width: project ? 670 : 540 }}>
        <div style={{ fontSize: 30, color: '#214c86', letterSpacing: 1 }}>
          {project ? headings.projects : hero.role}
        </div>
        <div
          style={{
            marginTop: 22,
            fontSize: project ? 86 : locale === 'ja' ? 98 : 79,
            lineHeight: 1.16,
          }}
        >
          {project ? project.title : hero.name}
        </div>
        <div style={{ marginTop: 32, fontSize: 34, color: '#596573' }}>{byline}</div>
      </div>
      <img
        alt=""
        src={'data:image/svg+xml;base64,' + drawing.toString('base64')}
        width={project ? 312 : 500}
        height={project ? 286 : 300}
      />
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Cormorant', data: latin, weight: 700 },
        { name: 'Mincho', data: japanese, weight: 700 },
      ],
    }
  );
}
