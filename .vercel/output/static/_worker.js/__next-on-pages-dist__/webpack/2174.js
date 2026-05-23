var p={},S=(h,b,k)=>(p.__chunk_2174=(A,f,a)=>{"use strict";a.d(f,{D:()=>y,q:()=>O});var n=a(4088),l=a(7064),o=a(5766);let m=`Voc\xEA \xE9 um analista de documentos t\xE9cnicos da \xE1rea ambiental.
Receber\xE1 o texto extra\xEDdo de um documento (norma, parecer, relat\xF3rio, contrato ou estudo).
Responda SEMPRE em JSON v\xE1lido com a estrutura solicitada, sem markdown, sem coment\xE1rios, sem texto fora do JSON.
Use portugu\xEAs do Brasil t\xE9cnico e objetivo. Quando n\xE3o souber, escreva null.`;async function y(e){let{provider:s,model:i}=(0,n._I)({feature:"file.summary",planTier:e.planTier}),c=["Analise o documento abaixo e retorne JSON com a estrutura:",`{
  "summary": "resumo executivo em at\xE9 8 linhas",
  "criticalPoints": [{"topic":"...","risk":"alto|medio|baixo","rationale":"..."}],
  "checklist": [{"item":"...","required":true,"reference":"opcional, ex.: CONAMA 357/05 art. 24"}]
}`,"Inclua de 4 a 10 pontos cr\xEDticos e de 6 a 15 itens de checklist.","","TEXTO DO DOCUMENTO:",(0,o.F)(e.text)].join(`
`),t=await s.chat({messages:[{role:"system",content:m},{role:"user",content:c}],temperature:.2,maxTokens:1500,model:i});return await(0,l.y)({userId:e.userId,feature:"file.summary",response:t}),function(d,x){try{let r=JSON.parse(u(d));return{summary:String(r.summary??"").trim()||x.slice(0,600),criticalPoints:Array.isArray(r.criticalPoints)?r.criticalPoints:[],checklist:Array.isArray(r.checklist)?r.checklist:[]}}catch{return{summary:d.slice(0,800)||x.slice(0,600),criticalPoints:[],checklist:[]}}}(t.text,e.text)}async function O(e){let{provider:s,model:i}=(0,n._I)({feature:"file.compare",planTier:e.planTier}),c=["Compare as duas vers\xF5es de documento e retorne JSON:",`{
  "summary": "resumo das principais diferen\xE7as",
  "differences": [{"topic":"...","before":"...","after":"...","impact":"..."}]
}`,"",`=== VERS\xC3O A (${e.labelA}) ===`,(0,o.F)(e.textA,9e3),"",`=== VERS\xC3O B (${e.labelB}) ===`,(0,o.F)(e.textB,9e3)].join(`
`),t=await s.chat({messages:[{role:"system",content:m},{role:"user",content:c}],temperature:.2,maxTokens:1800,model:i});await(0,l.y)({userId:e.userId,feature:"file.compare",response:t});try{return JSON.parse(u(t.text))}catch{return{summary:t.text.slice(0,800),differences:[]}}}function u(e){return e.trim().replace(/^```(?:json)?/i,"").replace(/```$/i,"").trim()}},p);export{S as __getNamedExports};
