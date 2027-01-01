import { styles } from '../styles';
import { SectionWrapper } from '../hoc';
import { contributions, gameProjects } from '../constants';

function ProjectCard({ name, description, image, tags, url, compact }) {
  const Card = url ? 'a' : 'article';
  return (
    <Card
      {...(url && { href: url, target: '_blank', rel: 'noopener noreferrer' })}
      className={`group bg-tertiary rounded-2xl text-left ${compact
        ? 'grid grid-cols-[22%_1fr] gap-x-3 xs:flex xs:flex-col p-3'
        : 'p-4'}`}
    >
      <img
        loading="lazy"
        src={image}
        alt=""
        className={`w-full rounded-xl object-cover grayscale group-hover:grayscale-0 group-focus-visible:grayscale-0 group-active:grayscale-0 transition-[filter] duration-300 motion-reduce:transition-none ${compact
          ? 'row-span-3 aspect-square xs:aspect-video'
          : 'aspect-[8/5]'}`}
      />
      <h4 className={`font-bold ${compact ? 'xs:mt-3 text-[15px] xs:text-[16px] [text-wrap:balance] leading-snug' : 'mt-5 text-xl'}`}>
        {name}{url && <span aria-hidden="true" className="text-accent-light">{compact ? '\u00a0' : ' '}↗</span>}
      </h4>
      <p className={`text-secondary ${compact ? 'mt-1 xs:mt-2 text-[13px] leading-5' : 'mt-2 text-sm leading-6'}`}>{description}</p>
      {tags && <p className="mt-auto pt-1.5 xs:pt-3 text-xs leading-5 text-accent-light">{tags.join(' · ')}</p>}
    </Card>
  );
}

function Works() {
  return (
    <>
      <p className={styles.sectionSubText}>My work</p>
      <h2 className={styles.sectionHeadText}>Projects.</h2>
      <div className="mt-12">
        <h3 className="text-2xl font-semibold mb-6">Personal Projects</h3>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {gameProjects.map(project => <ProjectCard key={project.name} {...project} />)}
        </div>
      </div>
      <div className="mt-12">
        <h3 className="text-2xl font-semibold mb-6">Projects I Contributed To</h3>
        <div className="grid gap-3 xs:gap-4 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {contributions.map(project => <ProjectCard key={project.name} {...project} compact />)}
        </div>
      </div>
    </>
  );
}

export default SectionWrapper(Works, 'projects');
