/* Shared data access helpers — ICOActivities 5.1.2 */
(function(root){
'use strict';
async function readAllPages(build,orders){
  var rows=[],offset=0,size=500;
  for(;;){var query=build();orders.forEach(k=>{query=query.order(k,{ascending:true})});
    var r=await query.range(offset,offset+size-1);if(r.error)throw r.error;
    var page=r.data||[];if(!page.length)return rows;rows.push(...page);offset+=page.length;
  }
}

const api={readAllPages};
if(typeof module==='object'&&module.exports)module.exports=api;else root.ICOData=Object.freeze(api);
})(typeof window!=='undefined'?window:globalThis);
