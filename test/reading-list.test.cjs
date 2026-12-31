const assert=require("node:assert/strict");
const fs=require("node:fs");
const vm=require("node:vm");
const context={window:{}};
vm.createContext(context);
vm.runInContext(fs.readFileSync("reading-list.js","utf8"),context);
const shelf=context.window.BookReadShelf;
function storage(initial=null){
 const data=new Map();
 if(initial!==null)data.set(shelf.key,initial);
 return {
  getItem(key){return data.has(key)?data.get(key):null},
  setItem(key,value){data.set(key,value)}
 };
}
assert.deepEqual(Array.from(shelf.load(storage(JSON.stringify(["a","b","a",3,""])))),["a","b"]);
assert.deepEqual(Array.from(shelf.load(storage("not-json"))),[]);
assert.deepEqual(Array.from(shelf.toggle(["a"],"b")),["a","b"]);
assert.deepEqual(Array.from(shelf.toggle(["a","b"],"a")),["b"]);
const store=storage();
assert.equal(shelf.save(store,["one","one","two"]),true);
assert.deepEqual(Array.from(shelf.load(store)),["one","two"]);
assert.equal(shelf.save(null,["one"]),false);
console.log("Book Read personal shelf tests passed.");
