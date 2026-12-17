// Plan byte ranges on whole compressed tile boundaries. The queue is only a
// hint. A request still starts when the engine gives a decoder a tile.
export function tileStore(files, request){
  const blocks=files.packs.map(()=>({size:0,ranges:[],full:false}));
  for(const [id,start,n] of Object.values(files.index)){
    blocks[id].size=Math.max(blocks[id].size,start+n);
  }
  const covering=(list,start,end)=>list.find(p=>p.start<=start&&end<=p.end);
  let plans=new Map();
  function plan(queue){
    const next=new Map();
    for(const {kind,tx,ty} of queue){
      const entry=files.index[kind+'/'+tx+'_'+ty+'.bin'];
      if(!entry)continue;
      const [id,start,n]=entry;
      if(covering(blocks[id].ranges,start,start+n))continue;
      if(!next.has(id))next.set(id,[]);
      next.get(id).push({start,end:start+n});
    }
    for(const [id,tiles] of next){
      const spans=[],{ranges}=blocks[id];
      tiles.sort((a,b)=>a.start-b.start);
      for(const tile of tiles){
        const prev=spans.at(-1);
        // A short gap costs less than a round trip on a mobile connection.
        if(prev&&tile.start-prev.end<=96*1024&&
           !ranges.some(r=>r.start>=prev.end&&r.end<=tile.start))prev.end=tile.end;
        else spans.push(tile);
      }
      next.set(id,spans);
    }
    plans=next;
  }
  function load(id,start,end){
    const block=blocks[id],size=block.size;
    const existing=covering(block.ranges,start,end);
    if(existing)return existing;
    const part={start,end};
    block.ranges.push(part);
    part.pending=(async()=>{
      const partial=start>0||end<size;
      const response=await request(files.packs[id],partial?{headers:{Range:'bytes='+start+'-'+(end-1)}}:{});
      if(response.status===200){
        const data=await response.arrayBuffer();
        if(data.byteLength!==size)throw Error('Truncated pack');
        // Some static servers ignore Range. Reuse their entire reply.
        part.start=0;part.end=size;
        block.ranges=[part];
        return data;
      }
      if(partial&&response.status===206&&
         response.headers.get('Content-Range')==='bytes '+start+'-'+(end-1)+'/'+size){
        const data=await response.arrayBuffer();
        if(data.byteLength===end-start)return data;
      }
      throw Error('Invalid pack response '+response.status);
    })().catch(error=>{
      block.ranges=block.ranges.filter(r=>r!==part);
      if(start===0&&end===size)throw error;
      block.full=true;
      return load(id,0,size).pending.then(data=>data.slice(start,end));
    });
    return part;
  }
  async function bytes(url){
    const key=url.split('?')[0].split('/city/').pop(),entry=files.index[key];
    if(!entry)throw Error('Unknown tile '+key);
    const [id,offset,n]=entry,block=blocks[id];
    let span=covering(block.ranges,offset,offset+n);
    if(!span){
      const batch=covering(plans.get(id)||[],offset,offset+n);
      span=!block.full&&batch?load(id,batch.start,batch.end):load(id,0,block.size);
    }
    const data=await span.pending;
    return data.slice(offset-span.start,offset-span.start+n);
  }
  return {bytes,plan};
}
