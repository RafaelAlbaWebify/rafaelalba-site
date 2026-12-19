export type Article = {slug:string;title:string;description:string;author:string;category:string;date:string;body:string;releaseApproved:boolean;cover:{src:string;alt:string;caption:string};figures:{src:string;alt:string;caption:string}[]};
// Only release-authorised content belongs here. Keep drafts outside public Git.
import registryData from './editorial/releases.json';
const registry:Article[]=registryData;
export const articles=registry.filter(a=>a.releaseApproved===true && /^\d{4}-\d{2}-\d{2}$/.test(a.date) && !Number.isNaN(Date.parse(a.date)));
