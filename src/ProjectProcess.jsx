import React from 'react';
import './project-process.css';

export default function ProjectProcess({title, steps, note}) {
  return <figure className="project-process"><figcaption>{title}</figcaption><ol>{steps.map(([label, detail], index) => <li key={label}><span className="process-number">0{index + 1}</span><h3>{label}</h3><p>{detail}</p>{index < steps.length - 1 && <span className="process-arrow" aria-hidden="true">→</span>}</li>)}</ol>{note && <p className="process-note">{note}</p>}</figure>;
}
