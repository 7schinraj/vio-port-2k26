import './SkillCard.css';

function SkillCard({ name, icon: Icon }) {
  return (
    <div className="skill-chip">
      <Icon className="skill-chip__icon" />
      <span className="skill-chip__name">{name}</span>
    </div>
  );
}

export default SkillCard;
