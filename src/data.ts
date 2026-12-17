export type Department = "Primary" | "JSS" | "SSS";
export const classes: Record<Department,string[]> = {
  Primary: ["Primary 1","Primary 2","Primary 3","Primary 4","Primary 5","Primary 6"],
  JSS: ["JSS 1","JSS 2","JSS 3"],
  SSS: ["SSS 1","SSS 2","SSS 3"]
};
export const subjects: Record<Department,string[]> = {
  Primary: ["English Studies","Mathematics","Basic Science","Basic Technology","Social Studies","Civic Education","Computer Studies","Agricultural Science","Physical and Health Education","Creative Arts","Home Economics","Religious Studies","Yoruba","French"],
  JSS: ["English Studies","Mathematics","Basic Science","Basic Technology","Business Studies","Social Studies","Civic Education","Computer Studies","Agricultural Science","Home Economics","Creative Arts","Physical and Health Education","Religious Studies","Yoruba","French"],
  SSS: ["English Language","Mathematics","Biology","Chemistry","Physics","Further Mathematics","Agricultural Science","Geography","Economics","Government","Literature in English","Commerce","Accounting","Civic Education","Computer Studies","Food and Nutrition","Technical Drawing","Visual Arts","Yoruba","French"]
};
export const sampleWords = [
  {word:"Environment",meaning:"The surroundings in which people, animals and plants live.",level:"Easy"},
  {word:"Knowledge",meaning:"Information and understanding gained through learning.",level:"Easy"},
  {word:"Diligence",meaning:"Careful and persistent effort in doing something.",level:"Medium"},
  {word:"Conscientious",meaning:"Wishing to do what is right and doing work carefully.",level:"Hard"},
  {word:"Pronunciation",meaning:"The way a word or language is spoken.",level:"Medium"}
];
