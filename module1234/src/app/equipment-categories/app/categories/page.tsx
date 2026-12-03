'use client';
import { useEffect, useState, type FormEvent } from 'react';
type Category = { id: number; name: string; description: string };
const initial: Category[] = [
 {id:1,name:'Laptops',description:'Portable computers and notebooks'},
 {id:2,name:'Monitors',description:'External displays and screens'},
 {id:3,name:'Cables',description:'Power and connectivity cables'},
 {id:4,name:'Audio Gear',description:'Microphones, speakers and headphones'}
];
export default function Categories(){
 const [categories,setCategories]=useState<Category[]>(initial);
 const [ready,setReady]=useState(false);
 const [search,setSearch]=useState('');
 const [open,setOpen]=useState(false);
 const [editing,setEditing]=useState<number|null>(null);
 const [name,setName]=useState('');
 const [description,setDescription]=useState('');
 const [error,setError]=useState('');
 useEffect(()=>{try{const saved=localStorage.getItem('equipment-categories');if(saved){const data=JSON.parse(saved);if(Array.isArray(data))setCategories(data);}}catch{setError('Saved data could not be loaded.');}setReady(true);},[]);
 useEffect(()=>{if(ready){try{localStorage.setItem('equipment-categories',JSON.stringify(categories));}catch{setError('Unable to save data in this browser.');}}},[categories,ready]);
 function showForm(category?:Category){setEditing(category?.id??null);setName(category?.name??'');setDescription(category?.description??'');setError('');setOpen(true);}
 function save(e:FormEvent<HTMLFormElement>){e.preventDefault();const clean=name.trim();if(!clean){setError('Category name is required.');return;}if(categories.some(c=>c.id!==editing&&c.name.toLowerCase()===clean.toLowerCase())){setError('Category already exists.');return;}setCategories(prev=>editing===null?[...prev,{id:Math.max(0,...prev.map(c=>c.id))+1,name:clean,description:description.trim()}]:prev.map(c=>c.id===editing?{...c,name:clean,description:description.trim()}:c));setOpen(false);setError('');}
 function remove(c:Category){if(window.confirm(`Delete ${c.name}?`))setCategories(prev=>prev.filter(item=>item.id!==c.id));}
 const filtered=categories.filter(c=>`${c.name} ${c.description}`.toLowerCase().includes(search.toLowerCase()));
 return <div className="shell"><aside><div className="brand">◇ Equipment<small>& Asset System</small></div><nav>{['Dashboard','Categories','Departments','Staff / Borrowers','Equipment & Loans'].map((item,i)=><div key={item} className={item==='Categories'?'nav active':'nav inactive'}><span>{['▦','▤','♙','♧','▣'][i]}</span>{item}</div>)}</nav><div className="bottom"><div>⚙ Settings</div><div>↪ Logout</div></div></aside><main><header><input aria-label="Search categories" placeholder="⌕  Search anything..." value={search} onChange={e=>setSearch(e.target.value)}/><div className="profile"><span className="avatar">A</span><div><b>Admin</b><small>Administrator</small></div></div></header><section className="content"><div className="crumb">Dashboard / Categories</div><div className="heading"><div><h1>Categories</h1><p>Manage equipment categories and classifications.</p></div><button onClick={()=>showForm()}>+ Add Category</button></div><div className="stat"><span className="stat-icon">▤</span><div><small>Total Categories</small><strong>{categories.length}</strong></div></div><section className="panel"><div className="panel-head"><div><h2>Category List</h2><p>View and manage all registered categories</p></div><input aria-label="Filter categories" placeholder="⌕  Search categories..." value={search} onChange={e=>setSearch(e.target.value)}/></div>{!open&&error&&<p role="alert">{error}</p>}<div className="table-wrap"><table><thead><tr><th>ID</th><th>Category Name</th><th>Description</th><th>Actions</th></tr></thead><tbody>{filtered.map(c=><tr key={c.id}><td>{c.id}</td><td><span className="category-icon">▤</span>{c.name}</td><td>{c.description||'—'}</td><td><button className="action" aria-label={`Edit ${c.name}`} onClick={()=>showForm(c)}>✎</button><button className="action delete" aria-label={`Delete ${c.name}`} onClick={()=>remove(c)}>✕</button></td></tr>)}{filtered.length===0&&<tr><td colSpan={4}>No categories found.</td></tr>}</tbody></table></div><footer>Showing {filtered.length} of {categories.length} categories</footer></section></section></main>{open&&<div className="overlay"><section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><h2 id="modal-title">{editing===null?'Add Category':'Edit Category'}</h2><form onSubmit={save}><label>Category Name<input autoFocus required value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Laptops"/></label><label>Description<textarea rows={4} value={description} onChange={e=>setDescription(e.target.value)} placeholder="Enter description"/></label>{error&&<p role="alert" className="error">{error}</p>}<div className="modal-actions"><button type="button" className="secondary" onClick={()=>{setOpen(false);setError('');}}>Cancel</button><button type="submit">{editing===null?'Add Category':'Save Changes'}</button></div></form></section></div>}</div>;
}
