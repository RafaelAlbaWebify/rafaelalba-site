import scrud from "./editorial/scrud.json";
export type Article = {slug:string;title:string;description:string;author:string;category:string;date:string|null;body:string};
export const articles:Article[]=[scrud];
