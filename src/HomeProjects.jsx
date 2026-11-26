import React from 'react';
import {Link} from 'react-router-dom';
import {projects} from './content';
import './home-projects.css';

export default function HomeProjects(){
  const selected=projects.filter(p=>p.title!=='FairScore');
  return <section className="wrap home-projects"><div className="section-heading"><h2>Research</h2><Link className="text-link" to="/research">All research</Link></div><div className="home-project-grid">{selected.map(p=><article key={p.title} className="home-project-card"><Link to={p.path} className="project-thumbnail" tabIndex={-1} aria-hidden="true"><img src={p.image} alt="" loading="lazy" width="960" height="640"/></Link><div className="home-project-copy"><span className="eyebrow">{p.type}</span><h3><Link to={p.path}>{p.title}</Link></h3><p>{p.detail}</p></div></article>)}</div></section>;
}
