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
  '/research':{title:'Research & Projects | Jabess Omane',heading:'Research and projects',description:'Research by Jabess Omane in trustworthy AI, AI safety, fairness, interpretability and human–AI interaction.',paragraphs:projects.map(p=>p.title+': '+p.detail)}
};
projects.forEach((p,i)=>{pages[p.path]={title:p.title+' | Jabess Omane',heading:p.title,description:p.desc,paragraphs:[p.type,p.detail,p.tags]};});
export function pageSchema(path){return {'@context':'https://schema.org','@graph':[profile,{'@type':'WebSite','@id':siteUrl+'/#website',url:siteUrl+'/',name:'Jabess Omane | digital_griot',publisher:{'@id':profile['@id']}},{'@type':path==='/about'?'ProfilePage':'WebPage',url:siteUrl+path,name:pages[path].title,isPartOf:{'@id':siteUrl+'/#website'},about:{'@id':profile['@id']}}]};}
