export type DayContent = { day: number; label: string; emoji: string; message: string; background: string; media?: string; mediaType?: 'image' | 'video' };
export const days: DayContent[] = Array.from({length:24},(_,i)=>({
  day:i+1,
  label:['A LITTLE SIGNAL','HELLO FROM HERE','TRANSMISSION FOUND','SOMETHING FOR YOU'][i%4],
  emoji:['★','♡','✳','✴','✦','☻'][i%6],
  message:['you found a small piece of my universe.','no notifications. just a little visit.','today, the internet is a tiny present.','to be continued...'][i%4],
  background:['#ff5db1','#c4ff35','#a5b8ff','#ffc54b'][i%4]
}));
/* Replace demo messages with media references before launch. Media stays on your own hosting. */
