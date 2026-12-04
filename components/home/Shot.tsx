import { BASE_PATH } from '@/app/site';

/** A product screenshot from public/assets/<name>-{800,1600}.{avif,webp}, lazy-loaded. */
export default function Shot({ name, width, height, alt }: { name: string; width: number; height: number; alt: string }) {
  const src = (w: number, ext: string) => `${BASE_PATH}/assets/${name}-${w}.${ext}`;
  const set = (ext: string) => `${src(800, ext)} 800w, ${src(1600, ext)} 1600w`;
  const sizes = '(min-width: 1120px) 1072px, calc(100vw - 2rem)';
  return (
    <picture>
      <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
      <img
        src={src(1600, 'webp')}
        srcSet={set('webp')}
        sizes={sizes}
        width={width}
        height={height}
        alt={alt}
        loading="lazy"
        decoding="async"
      />
    </picture>
  );
}
