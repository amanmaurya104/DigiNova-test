'use client';
import { ReactLenis } from 'lenis/react';
import { useTransform, motion, useScroll, MotionValue } from 'framer-motion';
import { useRef, forwardRef } from 'react';

interface ProjectData {
  title: string;
  description: string;
  link: string;
  color: string;
}

interface CardProps {
  i: number;
  title: string;
  description: string;
  url: string;
  color: string;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
}

export const Card = ({
  i,
  title,
  description,
  url,
  color,
  progress,
  range,
  targetScale,
}: CardProps) => {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start end', 'start start'],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [2, 1]);
  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div
      ref={container}
      className='h-screen flex items-center justify-center sticky top-0 px-3 sm:px-4'
    >
      <motion.div
        style={{
          backgroundColor: color,
          scale,
          opacity: 1,
          top: `calc(-5vh + ${i * 25}px)`,
        }}
        className='flex flex-col relative -top-[28%] sm:-top-[22%] md:-top-[25%] h-[420px] sm:h-[460px] md:h-[500px] w-[92%] sm:w-[85%] md:w-[80%] lg:w-[75%] rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 lg:p-12 origin-top shadow-2xl'
      >
        <h2 className='text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-center text-white mb-3 sm:mb-4 md:mb-6 leading-tight'>{title}</h2>
        <div className='flex flex-col sm:flex-row flex-1 min-h-0 mt-2 sm:mt-4 gap-4 sm:gap-6 md:gap-8 lg:gap-12'>
          <div className='w-full sm:w-[40%] relative sm:top-[5%] flex flex-col min-h-0'>
            <p className='text-xs sm:text-sm md:text-base text-white/90 leading-relaxed mb-3 sm:mb-6 line-clamp-4 sm:line-clamp-none'>{description}</p>
            <span className='flex items-center gap-2 pt-auto mt-auto shrink-0'>
              <a
                href={url}
                target='_blank'
                rel='noopener noreferrer'
                className='underline cursor-pointer text-white font-medium hover:text-white/80 transition-colors text-sm md:text-base'
              >
                See more
              </a>
              <svg
                width='22'
                height='12'
                viewBox='0 0 22 12'
                fill='none'
                xmlns='http://www.w3.org/2000/svg'
                className='text-white shrink-0'
              >
                <path
                  d='M21.5303 6.53033C21.8232 6.23744 21.8232 5.76256 21.5303 5.46967L16.7574 0.696699C16.4645 0.403806 15.9896 0.403806 15.6967 0.696699C15.4038 0.989592 15.4038 1.46447 15.6967 1.75736L19.9393 6L15.6967 10.2426C15.4038 10.5355 15.4038 11.0104 15.6967 11.3033C15.9896 11.5962 16.4645 11.5962 16.7574 11.3033L21.5303 6.53033ZM0 6.75L21 6.75V5.25L0 5.25L0 6.75Z'
                  fill='currentColor'
                />
              </svg>
            </span>
          </div>

          <div className='relative w-full sm:w-[60%] h-[180px] sm:h-full min-h-0 flex-1 rounded-lg sm:rounded-xl overflow-hidden shadow-lg'>
            <motion.div
              className='w-full h-full'
              style={{ scale: imageScale }}
            >
              <img 
                src={url} 
                alt={title} 
                className='absolute inset-0 w-full h-full object-cover' 
              />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

interface ComponentRootProps {
  projects: ProjectData[];
  title?: string;
  subtitle?: string;
}

const StackingCard = forwardRef<HTMLElement, ComponentRootProps>(
  ({ projects, title, subtitle }, ref) => {
    const container = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
      target: container,
      offset: ['start start', 'end end'],
    });

    return (
      <ReactLenis root>
        <main className='bg-transparent relative' ref={container}>
          {/* Header Section — tight on mobile, more space on larger screens */}
          <section className='text-white min-h-0 py-6 sm:min-h-[40vh] sm:py-16 md:min-h-[45vh] md:py-20 w-full bg-transparent grid place-content-center relative z-10'>
            <div className='absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:54px_54px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]'></div>

            <div className='relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto'>
              <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl 2xl:text-7xl px-4 sm:px-6 font-bold text-center tracking-tight leading-[120%] mb-3 sm:mb-4 md:mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent'>
                {title || 'Our Google Play Console Accounts'}
              </h1>
              {subtitle && (
                <p className='text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 max-w-3xl mx-auto mt-2 sm:mt-3 md:mt-4 leading-relaxed px-2'>
                  {subtitle}
                </p>
              )}
            </div>
          </section>

          {/* Cards Section — pulled up on mobile to reduce gap */}
          <section className='text-white w-full bg-transparent -mt-4 sm:mt-0 relative z-10'>
            {projects.map((project, i) => {
              const targetScale = 1 - (projects.length - i) * 0.05;
              return (
                <Card
                  key={`p_${i}`}
                  i={i}
                  url={project.link}
                  title={project.title}
                  color={project.color}
                  description={project.description}
                  progress={scrollYProgress}
                  range={[i * 0.25, 1]}
                  targetScale={targetScale}
                />
              );
            })}
          </section>
        </main>
      </ReactLenis>
    );
  }
);

StackingCard.displayName = 'StackingCard';

export default StackingCard;
