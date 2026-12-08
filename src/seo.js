import {aboutParagraphs,researchInterests,researchQuestions,broaderInterests} from './about-copy.js';
import {projects} from './content.js';

export const siteUrl='https://jabessomaneportfolio.vercel.app';
export const profile={
  '@type':'Person','@id':siteUrl+'/#jabess-omane',name:'Jabess Omane',alternateName:'digital_griot',
  url:siteUrl+'/',email:'omanijabess47@gmail.com',jobTitle:'AI Research Engineer',
  description:'Research and writing by Jabess Omane on trustworthy AI, AI safety, fairness and the social settings in which AI is used. Based in Accra, Ghana.',
  image:siteUrl+'/assets/jabess-speaking-2026.jpeg',
  sameAs:['https://github.com/1SonOfGlory','https://www.linkedin.com/in/jabess-omane-75919b225/']
};
export const pages={
  '/':{title:'Jabess Omane | AI Research Engineer & digital_griot',heading:'Jabess Omane',description:profile.description,paragraphs:['I work on trustworthy AI and AI safety, studying model behaviour and the people and institutions around it. I want AI systems to be fair, accessible and inclusive.',researchInterests,researchQuestions,broaderInterests,...projects.map(p=>p.title+': '+p.detail)]},
  '/about':{title:'About Jabess Omane | digital_griot',heading:'About Jabess Omane',description:profile.description,paragraphs:[...aboutParagraphs,researchInterests,researchQuestions,broaderInterests,"BTech in Mechatronics Engineering, Koforidua Technical University, 2021–2024. First Class Honours."]},
  '/research':{title:'Research & Projects | Jabess Omane',heading:'Research and projects',description:'Research by Jabess Omane in trustworthy AI, AI safety, fairness, interpretability and human–AI interaction.',paragraphs:projects.map(p=>p.title+': '+p.detail)},
  '/education':{title:'Education & Continuing Study | Jabess Omane',heading:'Education and continuing study',description:'Jabess Omane studied mechatronics engineering at Koforidua Technical University and continues to study machine learning, AI safety, fairness and public policy.',paragraphs:['BTech in Mechatronics Engineering, Koforidua Technical University. First Class Honours.','Engineering projects include the 3-DOF SCARA ITX robotic arm and IntelliTap, a contactless tap concept.','Continuing study includes Introduction to Agent-Based Models, ARENA learning materials, Introduction to ML Safety, AI Research Foundations, Mathematics of Machine Learning Summer School, Assessing and Mitigating Bias and Discrimination in AI, and Machine Learning for Public Policy.']},
  '/library':{title:'Reading List & Learning Resources | Jabess Omane',heading:'Reading list and learning resources',description:'Books, papers, talks and educational resources recommended by Jabess Omane for studying AI, society, research and writing.',paragraphs:['A curated library of reading, watching and learning resources.','Browse recommended papers, videos and educational materials on machine learning, AI safety and the social context of technology.']},
  '/journal':{title:'Writing & Essays | Jabess Omane',heading:'Writing and essays by Jabess Omane',description:'Essays and notes by Jabess Omane, writing as digital_griot about politics, music, culture, technology and personal life.',paragraphs:['The Journal collects essays and notes by Jabess Omane, writing as digital_griot.','Topics include politics, music, culture, technology and personal life.']},
  '/credentials':{title:'CV & Professional Profiles | Jabess Omane',heading:'CV and professional profiles',description:'Find Jabess Omane’s GitHub, LinkedIn, selected writing and contact details. Research CV and academic transcript are available on request.',paragraphs:['Professional profiles, selected work and writing samples.','Research CV and academic transcript are available by personal request.']}
};
projects.forEach((p,i)=>{pages[p.path]={title:p.title+' | Jabess Omane',heading:p.title,description:p.desc,paragraphs:[p.type,p.detail,p.tags]};});
export function pageSchema(path){return {'@context':'https://schema.org','@graph':[profile,{'@type':'WebSite','@id':siteUrl+'/#website',url:siteUrl+'/',name:'Jabess Omane | digital_griot',publisher:{'@id':profile['@id']}},{'@type':path==='/about'?'ProfilePage':'WebPage',url:siteUrl+path,name:pages[path].title,isPartOf:{'@id':siteUrl+'/#website'},...(path==='/about'?{mainEntity:{'@id':profile['@id']}}:{about:{'@id':profile['@id']}})}]};}
