import {aboutParagraphs,researchInterests,researchQuestions,broaderInterests} from './about-copy.js';
import {projects} from './content.js';

export const siteUrl='https://jabessomaneportfolio.vercel.app';
export const profile={
  '@type':'Person','@id':siteUrl+'/#jabess-omane',name:'Jabess Omane',alternateName:'digital_griot',
  url:siteUrl+'/',email:'omanijabess47@gmail.com',jobTitle:'AI Research Engineer',
  description:'Research and writing by Jabess Omane. Explainable machine learning and AI safety, based in Accra, Ghana.',
  image:siteUrl+'/assets/jabess-speaking-2026.jpeg',
  sameAs:['https://github.com/1SonOfGlory','https://www.linkedin.com/in/jabess-omane-75919b225/']
};
export const pages={
  '/':{title:'Jabess Omane | AI Research Engineer & digital_griot',heading:'Jabess Omane',description:profile.description,paragraphs:['I study how AI systems explain their decisions, how those explanations affect people, and whether reported improvements hold up under closer testing.',researchInterests,researchQuestions,broaderInterests,...projects.map(p=>p.title+': '+p.detail)]},
  '/about':{title:'About Jabess Omane | digital_griot',heading:'About Jabess Omane',description:profile.description,paragraphs:[...aboutParagraphs,researchInterests,researchQuestions,broaderInterests,"BTech in Mechatronics Engineering, Koforidua Technical University, 2021–2024. First Class Honours."]},
  '/research':{title:'Research & Projects | Jabess Omane',heading:'Research and projects',description:'Research by Jabess Omane in explainable machine learning and AI safety.',paragraphs:projects.map(p=>p.title+': '+p.detail)}
};
projects.forEach((p,i)=>{pages[p.path]={title:p.title+' | Jabess Omane',heading:p.title,description:p.desc,paragraphs:[p.type,p.detail,p.tags]};});
export function pageSchema(path){return {'@context':'https://schema.org','@graph':[profile,{'@type':'WebSite','@id':siteUrl+'/#website',url:siteUrl+'/',name:'Jabess Omane | digital_griot',publisher:{'@id':profile['@id']}},{'@type':path==='/about'?'ProfilePage':'WebPage',url:siteUrl+path,name:pages[path].title,isPartOf:{'@id':siteUrl+'/#website'},about:{'@id':profile['@id']}}]};}
