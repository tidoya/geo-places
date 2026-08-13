import { aboutProfile } from '@/helpers/about';
import './aboutView.css';

export function AboutView() {
  return (
    <div className="about">
      <div className="container about__inner">
        <section className="about__profile">
          <h1 className="about__name">{aboutProfile.name}</h1>
          <p className="about__role">{aboutProfile.role}</p>
          <p className="about__description">{aboutProfile.description}</p>
          <ul className="about__contacts">
            {aboutProfile.contacts.map((contact) => (
              <li key={contact.label}>
                {contact.href ? (
                  <a href={contact.href}>
                    {contact.label} · {contact.value}
                  </a>
                ) : (
                  <span>
                    {contact.label} · {contact.value}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section className="about__skills">
          <h2 className="about__section-title">Скиллы</h2>
          {aboutProfile.skillGroups.map((group) => (
            <div key={group.title} className="skill-group">
              <h3 className="skill-group__title">{group.title}</h3>
              <ul className="skill-group__list">
                {group.skills.map((skill) => (
                  <li key={skill.name} className="skill-group__item">
                    <span className="skill-group__name">{skill.name}</span>
                    <span className="skill-group__level">{skill.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
