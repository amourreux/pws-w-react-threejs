import { styles } from '../styles';
import { SectionWrapper } from '../hoc';
import { contributions, personalProjects } from '../constants';

function ProjectCard({ name, description, image, tags, url }) {
  const Card = url ? 'a' : 'article';
  return (
    <Card
      {...(url && { href: url, target: '_blank', rel: 'noopener noreferrer' })}
      className="group bg-tertiary p-4 rounded-2xl text-left"
    >
      <img
        loading="lazy"
        src={image}
        alt=""
        className="w-full aspect-[8/5] rounded-xl object-cover grayscale group-hover:grayscale-0 group-focus-visible:grayscale-0 group-active:grayscale-0 transition-[filter] duration-300 motion-reduce:transition-none"
      />
      <h4 className="mt-5 font-bold text-xl">
        {name} {url && <span aria-hidden="true" className="text-accent-light">↗</span>}
      </h4>
      <p className="mt-2 text-secondary text-sm leading-6">{description}</p>
      {tags && <p className="mt-4 text-sm text-accent-light">{tags.join(' · ')}</p>}
    </Card>
  );
}

function Works() {
  return (
    <>
      <p className={styles.sectionSubText}>My work</p>
      <h2 className={styles.sectionHeadText}>Projects.</h2>
      {[
        ['Personal Projects', personalProjects],
        ['Projects I Contributed To', contributions],
      ].map(([heading, projects]) => (
        <div key={heading} className="mt-12">
          <h3 className="text-2xl font-semibold mb-6">{heading}</h3>
          <div className={`grid gap-6 ${projects.length === 4 ? 'md:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-3'}`}>
            {projects.map(project => <ProjectCard key={project.name} {...project} />)}
          </div>
        </div>
      ))}
    </>
  );
}

export default SectionWrapper(Works, 'projects');
