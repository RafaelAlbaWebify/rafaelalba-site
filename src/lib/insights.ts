export type Article = {slug:string;title:string;description:string;author:string;category:string;date:string;body:string;releaseApproved:boolean;cover:{src:string;alt:string;caption:string};figures:{src:string;alt:string;caption:string}[]};
// Only release-authorised content belongs here. Keep drafts outside public Git.
import registryData from './editorial/releases.json';
const registry:Article[]=registryData;
import { isReleased } from './editorial/release-policy.cjs';
export const articles=registry.filter(isReleased);
