import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCode, faDesktop, faServer, faMobileScreen, faGamepad,
  faPalette, faPencil, faPaintBrush, faMonument, faMedal, faPersonSwimming,
  faBicycle, faPersonRunning,
} from '@fortawesome/free-solid-svg-icons';
import { styles } from '../styles';
import { SectionWrapper } from '../hoc';
import { currentRole, gameProjects } from '../constants';
import './About.css';

const roles = [
  {
    title: currentRole, icon: faCode,
    parts: [['Frontend', faDesktop], ['Backend', faServer], ['Mobile', faMobileScreen]],
  },
  {
    title: 'Game Designer', icon: faGamepad,
    badge: `${gameProjects.length} Game Project${gameProjects.length === 1 ? '' : 's'}`,
  },
  {
    title: 'Artist', icon: faPalette, badge: '1st Place · Art Competition',
    parts: [['Pencil Drawing', faPencil], ['Watercolor', faPaintBrush], ['Sculpture', faMonument]],
  },
  {
    title: 'Triathlete', icon: faMedal, badge: '2× Half Ironman Finisher',
    parts: [['Swim', faPersonSwimming], ['Cycle', faBicycle], ['Run', faPersonRunning]],
  },
];

function RoleCard({ title, icon, parts, badge }) {
  const [open, setOpen] = useState(false);
  const face = (
    <span className="role-face">
      <FontAwesomeIcon icon={icon} size="3x" />
      <span>{title}</span>
      {badge && <small>{badge}</small>}
    </span>
  );

  if (!parts) return <div className="role-card">{face}</div>;

  return (
    <button
      type="button"
      className="role-card"
      aria-expanded={open}
      aria-label={[title, badge, ...(open ? parts.map(([label]) => label) : [])].filter(Boolean).join(', ')}
      onPointerEnter={event => event.pointerType === 'mouse' && setOpen(true)}
      onPointerLeave={event => event.pointerType === 'mouse' && setOpen(false)}
      onClick={event => setOpen(event.nativeEvent.pointerType === 'mouse' && event.detail ? true : !open)}
      onBlur={() => setOpen(false)}
      onKeyDown={event => event.key === 'Escape' && setOpen(false)}
    >
      {face}
      <span className="role-parts">
        {parts.map(([label, symbol]) => (
          <span key={label}><FontAwesomeIcon icon={symbol} />{label}</span>
        ))}
      </span>
    </button>
  );
}

function About() {
  return (
    <>
      <p className={styles.sectionSubText}>Introduction</p>
      <h2 className={styles.sectionHeadText}>Overview.</h2>
      <p className="mt-4 mx-auto text-secondary text-[17px] max-w-2xl leading-[30px]">
        I build web and mobile apps and design games. Away from the screen,
        I draw, paint, sculpt and train for triathlons.
      </p>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {roles.map(role => <RoleCard key={role.title} {...role} />)}
      </div>
    </>
  );
}

export default SectionWrapper(About, 'about');
