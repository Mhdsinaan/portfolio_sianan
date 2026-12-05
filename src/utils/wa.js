import {R} from "../data/resort";
export const waUrl=t=>`https://wa.me/${R.wa}?text=${encodeURIComponent(t)}`;
export const DEFAULT="Hello Eagle Red Casino Resort, I would like to know more about your accommodation, pricing and booking details.";
export const roomMsg=n=>`Hello Eagle Red Casino Resort, I am interested in your ${n}. Please share more details about availability and pricing.`;
export const openWa=t=>window.open(waUrl(t),"_blank","noopener");
export const phoneOk=v=>/^[6-9]\d{9}$/.test(v.replace(/[\s-]/g,"").replace(/^(\+91|91|0)/,""));
export const today=()=>new Date().toISOString().slice(0,10);
