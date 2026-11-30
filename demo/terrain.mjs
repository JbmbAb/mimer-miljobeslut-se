// Heights sampled from the owner's LM raster. No vertical exaggeration.
export function heightAt(grid, longitude, latitude) {
  const [w,s,e,n]=grid.bounds;
  if(longitude<w||longitude>e||latitude<s||latitude>n)return 0;
  const x=Math.max(0,Math.min(grid.width-1,(longitude-w)/(e-w)*(grid.width-1)));
  const y=Math.max(0,Math.min(grid.height-1,(n-latitude)/(n-s)*(grid.height-1)));
  const x0=Math.floor(x),y0=Math.floor(y),x1=Math.min(x0+1,grid.width-1),y1=Math.min(y0+1,grid.height-1);
  const values=[grid.heights[y0][x0],grid.heights[y0][x1],grid.heights[y1][x0],grid.heights[y1][x1]];
  const valid=values.filter(v=>Number.isFinite(v)&&v>-1000);
  if(!valid.length)return 0;
  const fallback=valid.reduce((a,b)=>a+b,0)/valid.length;
  const [a,b,c,d]=values.map(v=>Number.isFinite(v)&&v>-1000?v:fallback);
  return (a*(1-(x-x0))+b*(x-x0))*(1-(y-y0))+(c*(1-(x-x0))+d*(x-x0))*(y-y0);
}
