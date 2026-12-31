(function(root){
 "use strict";
 const KEY="book-read:saved-v1";
 function normalize(value){
  if(!Array.isArray(value))return [];
  return [...new Set(value.filter(id=>typeof id==="string"&&id.trim()!==""&&id.length<=128))].slice(0,500);
 }
 function load(storage){
  if(!storage||typeof storage.getItem!=="function")return [];
  try{return normalize(JSON.parse(storage.getItem(KEY)||"[]"))}catch{return []}
 }
 function save(storage,ids){
  if(!storage||typeof storage.setItem!=="function")return false;
  try{storage.setItem(KEY,JSON.stringify(normalize(ids)));return true}catch{return false}
 }
 function toggle(ids,id){
  if(typeof id!=="string"||!id.trim()||id.length>128)return normalize(ids);
  const next=new Set(normalize(ids));
  if(next.has(id))next.delete(id);else next.add(id);
  return [...next].slice(0,500);
 }
 root.BookReadShelf=Object.freeze({key:KEY,normalize,load,save,toggle});
})(window);
