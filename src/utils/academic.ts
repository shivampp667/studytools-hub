export function academicResult(mode: string, a: number[]): string {
  if (a.some(n => !Number.isFinite(n) || n < 0)) throw Error('Enter valid non-negative numbers.');
  const [x,y,z,w,v] = a;
  if(mode==='weighted') { let total=0, credits=0; for(let i=0;i<a.length;i+=2){if(a[i]>10 || a[i+1]<=0) throw Error('SGPA must be 0–10 and credits must be positive.'); total+=a[i]*a[i+1]; credits+=a[i+1];} return `Weighted CGPA: ${(total/credits).toFixed(2)} / 10`; }
  if(mode==='target') {if(x>10||z>10||y<=0||w<=0) throw Error('Use grades from 0–10 and positive credits.'); const n=(z*(y+w)-x*y)/w; return n>10+1e-9?'Target is not achievable with these credits.':`Required SGPA: ${Math.max(0,n).toFixed(2)} / 10`;}
  if(mode==='backlog'){if(z<=0||w<=0||x>z||y>z+w) throw Error('Check maximum marks and passing total.'); const n=Math.max(0,y-x);return n>w?'Passing total is not achievable in this exam.':`Minimum exam marks: ${Math.ceil(n)} / ${w}`;}
  if(x>100||y>100||z>10||w>100||v>10||!Number.isInteger(a[5])||!Number.isInteger(a[6])) throw Error('Check percentage, CGPA and whole-number backlog limits.');
  return x>=w&&y>=w&&z>=v&&a[5]<=a[6]?'Meets the entered criteria.':'Does not meet all entered criteria.';
}
