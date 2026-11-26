import React from 'react';
import {researchInterests, researchQuestions, broaderInterests} from './about-copy';
export default function Interests(){return <section className="interests"><div><h2>Research interests</h2><p>{researchInterests}</p><p>{researchQuestions}</p></div><div><h2>Broader interests</h2><p>{broaderInterests}</p></div></section>;}
