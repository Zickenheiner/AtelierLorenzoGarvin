import { cn } from '@/core/utils/cn';

export interface PrestationItem {
  id?: string;
  title: string;
  body: string;
}

export interface PrestationGroup {
  id?: string;
  title: string;
  body?: string;
  list?: string[];
  items?: PrestationItem[];
}

interface Props {
  eyebrow?: string;
  intro?: string;
  groups: PrestationGroup[];
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  imageAlign?: 'center' | 'end';
  imageClassName?: string;
  className?: string;
}

const bodyClassName = 'whitespace-pre-line text-[13px] leading-[20px] text-[#5f5e5e]';
const bodyStyle = { fontFamily: 'var(--font-body)', fontWeight: 400 };

function PrestationBody({ text }: { text: string }) {
  return (
    <p className={bodyClassName} style={bodyStyle}>
      {text}
    </p>
  );
}

export default function PrestationSection({
  eyebrow,
  intro,
  groups,
  image,
  imageAlt,
  imageWidth,
  imageHeight,
  imageAlign = 'center',
  imageClassName,
  className,
}: Props) {
  return (
    <section className={cn('w-full px-8', className)}>
      <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-12 lg:grid-cols-2">
        <div className="flex flex-col gap-10">
          {(eyebrow || intro) && (
            <div className="flex flex-col gap-3">
              {eyebrow && (
                <span
                  className="text-[16px] leading-[17px] tracking-[0.14em] text-lga-muted uppercase"
                  style={{ fontFamily: 'var(--font-body)', fontWeight: 600 }}
                >
                  {eyebrow}
                </span>
              )}
              {intro && <PrestationBody text={intro} />}
            </div>
          )}

          {groups.map((group) => (
            <div key={group.title} id={group.id} className="flex scroll-mt-28 flex-col gap-4">
              <h2
                className="self-start text-[18px] leading-[30px] text-black underline decoration-1 underline-offset-4"
                style={{ fontFamily: 'var(--font-body)', fontWeight: 600 }}
              >
                {group.title}
              </h2>

              {group.body && <PrestationBody text={group.body} />}

              {group.list && (
                <ul className={cn(bodyClassName, 'list-disc pl-5')} style={bodyStyle}>
                  {group.list.map((entry) => (
                    <li key={entry}>{entry}</li>
                  ))}
                </ul>
              )}

              {group.items?.map((item) => (
                <article
                  key={item.title}
                  id={item.id}
                  className="flex scroll-mt-28 flex-col gap-2 pt-2"
                >
                  <h3
                    className="text-[16px] leading-[20px] text-black"
                    style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}
                  >
                    {item.title}
                  </h3>
                  <PrestationBody text={item.body} />
                </article>
              ))}
            </div>
          ))}
        </div>

        <div
          className={cn(
            'flex',
            imageAlign === 'center' ? 'items-center' : 'items-end',
          )}
        >
          <img
            src={image}
            alt={imageAlt}
            width={imageWidth}
            height={imageHeight}
            loading="lazy"
            className={cn('h-auto w-full object-cover grayscale', imageClassName)}
          />
        </div>
      </div>
    </section>
  );
}
