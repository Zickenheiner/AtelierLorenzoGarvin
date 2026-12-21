import { Container } from '@/core/components/ui/container';
import { Section } from '@/core/components/ui/section';
import { cn } from '@/core/utils/cn';

interface Block {
  title: string;
  body: string;
}

interface SectionLink {
  label: string;
  href: string;
}

interface Props {
  blocks: Block[];
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  reverse?: boolean;
  link?: SectionLink;
  background?: 'bg' | 'surface';
}

const STEP_PATTERN = /^\d{2}\s*—/;

export default function AtelierSection({
  blocks,
  image,
  imageAlt,
  imageWidth,
  imageHeight,
  reverse,
  link,
  background = 'bg',
}: Props) {
  return (
    <Section background={background} padding="both">
      <Container
        className={cn(
          'grid grid-cols-1 gap-10 lg:items-center lg:gap-12',
          reverse ? 'lg:grid-cols-[464fr_668fr]' : 'lg:grid-cols-[668fr_464fr]',
        )}
      >
        <div className={cn('flex flex-col gap-10', reverse && 'lg:order-2')}>
          {blocks.map((block) => (
            <article key={block.title} className="flex flex-col gap-4">
              <h2 className="font-body text-[18px] leading-[40px] font-medium text-black">
                {block.title}
              </h2>
              {block.body.split('\n\n').map((paragraph) =>
                STEP_PATTERN.test(paragraph) ? (
                  <p
                    key={paragraph}
                    className="font-body text-[14px] leading-[20px] font-semibold text-[var(--lga-ink)]"
                  >
                    {paragraph}
                  </p>
                ) : (
                  <p
                    key={paragraph}
                    className="font-body text-justify text-[13px] leading-[18px] font-normal whitespace-pre-line text-[#5f5e5e]"
                  >
                    {paragraph}
                  </p>
                ),
              )}
            </article>
          ))}

          {link && (
            <a
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="font-body w-fit text-[13px] font-semibold tracking-[0.05em] text-black underline underline-offset-4 transition-opacity hover:opacity-70"
            >
              {link.label}
            </a>
          )}
        </div>

        <div
          className={cn(
            'flex w-full',
            reverse ? 'lg:order-1 lg:justify-end' : 'lg:justify-center',
          )}
        >
          <img
            src={image}
            alt={imageAlt}
            width={imageWidth}
            height={imageHeight}
            loading="lazy"
            className="h-auto w-full grayscale"
            style={{ maxWidth: `${imageWidth}px` }}
          />
        </div>
      </Container>
    </Section>
  );
}
