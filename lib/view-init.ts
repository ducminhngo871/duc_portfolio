/* The chosen style and layout live on <html> as data-style / data-layout.
   CSS reads them directly, so the right view is painted before React loads. */

export const styleOptions = [
  { id: "signature", label: "Signature", description: "My everyday look." },
  { id: "blueprint", label: "Blueprint", description: "For the data-minded." },
  { id: "magazine", label: "Magazine", description: "Sit back and read." },
] as const;

export const layoutOptions = [
  { id: "multi", label: "Multi-page", description: "Each section has its own page." },
  { id: "single", label: "Single page", description: "Everything in one scroll." },
] as const;

export type StyleId = (typeof styleOptions)[number]["id"];
export type LayoutId = (typeof layoutOptions)[number]["id"];

export const DEFAULT_STYLE: StyleId = "signature";
export const DEFAULT_LAYOUT: LayoutId = "multi";

/* Runs inline before paint. ?style= and ?layout= let you share a link to a
   specific view, e.g. /?style=magazine&layout=single */
export const viewInitScript = `(function(){var r=document.documentElement,q=new URLSearchParams(location.search);function pick(k,ok,d){var v=q.get(k),s=null;try{s=localStorage.getItem('portfolio-'+k)}catch(e){}if(ok.indexOf(v)>-1){try{localStorage.setItem('portfolio-'+k,v)}catch(e){}return v}return ok.indexOf(s)>-1?s:d}r.dataset.style=pick('style',${JSON.stringify(
  styleOptions.map((o) => o.id),
)},'${DEFAULT_STYLE}');r.dataset.layout=pick('layout',${JSON.stringify(
  layoutOptions.map((o) => o.id),
)},'${DEFAULT_LAYOUT}');if(q.has('style')||q.has('layout')){q.delete('style');q.delete('layout');var t=q.toString();history.replaceState(history.state,'',location.pathname+(t?'?'+t:'')+location.hash)}})();`;
