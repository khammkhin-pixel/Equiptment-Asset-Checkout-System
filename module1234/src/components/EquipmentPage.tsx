"use client";

import { useMemo, useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { Users, Pencil, Trash2, Plus, Search, Laptop } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

type Equipment = {
  id: number;
  serialNumber: string;
  itemName: string;
  categoryId: string;
  status: "available" | "checked-out" | "maintenance";
  assignedToMemberId: string;
};

const initialItems: Equipment[] = [
  { id: 1, serialNumber: "EQ-2026-001", itemName: "Dell Latitude 5440", categoryId: "Laptop", status: "available", assignedToMemberId: "—" },
  { id: 2, serialNumber: "EQ-2026-002", itemName: "HP ProBook 450", categoryId: "Laptop", status: "checked-out", assignedToMemberId: "STF-001" },
  { id: 3, serialNumber: "EQ-2026-003", itemName: "Canon EOS 250D", categoryId: "Camera", status: "maintenance", assignedToMemberId: "—" },
  { id: 4, serialNumber: "EQ-2026-004", itemName: "Epson Projector", categoryId: "Projector", status: "available", assignedToMemberId: "—" },
];

const emptyForm = { serialNumber: "", itemName: "", categoryId: "Laptop", status: "available" as Equipment["status"], assignedToMemberId: "" };

export default function EquipmentPage() {
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [items, setItems] = useState<Equipment[]>(initialItems);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [modal, setModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);

  const filtered = useMemo(() => items.filter((item) => {
    const q = search.toLowerCase();
    const matchesSearch = [item.serialNumber, item.itemName, item.categoryId, item.assignedToMemberId].some((v) => v.toLowerCase().includes(q));
    return matchesSearch && (filter === "all" || item.status === filter);
  }), [items, search, filter]);

  const counts = {
    total: items.length,
    available: items.filter((x) => x.status === "available").length,
    checked: items.filter((x) => x.status === "checked-out").length,
    maintenance: items.filter((x) => x.status === "maintenance").length,
  };

  function openAdd() { setEditingId(null); setForm(emptyForm); setModal(true); }
  function openEdit(item: Equipment) {
    setEditingId(item.id);
    setForm({ serialNumber: item.serialNumber, itemName: item.itemName, categoryId: item.categoryId, status: item.status, assignedToMemberId: item.assignedToMemberId === "—" ? "" : item.assignedToMemberId });
    setModal(true);
  }
  function saveItem(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const assigned = form.status === "checked-out" ? (form.assignedToMemberId.trim() || "Unassigned") : "—";
    if (editingId !== null) {
      setItems((prev) => prev.map((x) => x.id === editingId ? { ...x, ...form, assignedToMemberId: assigned } : x));
    } else {
      setItems((prev) => [{ id: Math.max(0, ...prev.map((x) => x.id)) + 1, ...form, assignedToMemberId: assigned }, ...prev]);
    }
    setModal(false);
  }
  function removeItem(id: number) {
    if (window.confirm("Are you sure you want to delete this equipment?")) setItems((prev) => prev.filter((x) => x.id !== id));
  }

  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <Navbar />
        <div className="equipment-heading">
          <div>
            {/* <div className="breadcrumb">Dashboard <span>/</span> Equipment &amp; Loans</div> */}
            <h1 className="page-title">Equipment &amp; Loans</h1>
            {/* <p className="page-description">Manage equipment inventory, availability and loan assignments.</p> */}
          </div>
          <button className="primary-btn" onClick={openAdd}>＋ Add Equipment</button>
        </div>

        <section className="equipment-stats">
          <div className="equipment-stat"><div className="stat-icon red"><Laptop size={20} /></div><div><p>Total Equipment</p><strong>{counts.total}</strong></div></div>
          <div className="equipment-stat"><div className="stat-icon green">✓</div><div><p>Available</p><strong>{counts.available}</strong></div></div>
          <div className="equipment-stat"><div className="stat-icon orange">↗</div><div><p>Checked Out</p><strong>{counts.checked}</strong></div></div>
          <div className="equipment-stat"><div className="stat-icon gray">⚙</div><div><p>Maintenance</p><strong>{counts.maintenance}</strong></div></div>
        </section>

        <section className="equipment-panel">
          <div className="panel-top">
            <div><h2>Equipment List</h2>
            </div>
            <div className="table-tools">
              <div className="table-search">⌕ <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search equipment..." /></div>
              <select value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filter by status">
                <option value="all">All Status</option><option value="available">Available</option><option value="checked-out">Checked Out</option><option value="maintenance">Maintenance</option>
              </select>
            </div>
          </div>
          <div className="table-wrap">
            <table className="equipment-table">
              <thead><tr><th>Equipment</th><th>Serial Number</th><th>Category</th><th>Status</th><th>Assigned To</th><th>Actions</th></tr></thead>
              <tbody>
                {filtered.map((item) => <tr key={item.id}>
                  <td><div className="item-name"><span className="item-icon">▣</span><strong>{item.itemName}</strong></div></td>
                  <td className="serial">{item.serialNumber}</td><td>{item.categoryId}</td>
                  <td><span className={`status-pill ${item.status}`}>{item.status === "checked-out" ? "Checked Out" : item.status[0].toUpperCase() + item.status.slice(1)}</span></td>
                  <td>{item.assignedToMemberId}</td>
                  <td> <div className="category-actions">
                            <button
                              type="button"
                              className="category-edit-btn"
                              onClick={() => openEdit(item)}
                              title="Edit"
                            >
                              <Pencil size={16} />
                            </button>

                           <button
  onClick={() => setDeleteId(item.id)}
  className="category-delete-btn"
  title="Delete Equipment"
>
  <Trash2 size={16} />
</button>
                          </div></td>
                </tr>)}
                {filtered.length === 0 && <tr><td colSpan={6} className="empty-row">No equipment found. Try another search or add equipment.</td></tr>}
              </tbody>
            </table>
          </div>
          <div className="table-footer">Showing <strong>{filtered.length}</strong> of <strong>{items.length}</strong> equipment records</div>
        </section>
      </main>

      {modal && <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) setModal(false); }}>
        <form className="equipment-modal" onSubmit={saveItem}>
          <div className="modal-heading"><div><h2>{editingId === null ? "Add Equipment" : "Edit Equipment"}</h2><p>Enter the equipment information below.</p></div><button type="button" className="close-modal" onClick={() => setModal(false)}>×</button></div>
          <label>Equipment Name<input required value={form.itemName} onChange={(e) => setForm({ ...form, itemName: e.target.value })} placeholder="e.g. Dell Latitude 5440" /></label>
          <label>Serial Number<input required value={form.serialNumber} onChange={(e) => setForm({ ...form, serialNumber: e.target.value })} placeholder="e.g. EQ-2026-005" /></label>
          <div className="form-two"><label>Category<select value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })}><option>Laptop</option><option>Desktop</option><option>Camera</option><option>Projector</option><option>Accessory</option><option>Other</option></select></label>
            <label>Status<select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as Equipment["status"] })}><option value="available">Available</option><option value="checked-out">Checked Out</option><option value="maintenance">Maintenance</option></select></label></div>
          {form.status === "checked-out" && <label>Assigned To Member ID<input value={form.assignedToMemberId} onChange={(e) => setForm({ ...form, assignedToMemberId: e.target.value })} placeholder="e.g. STF-001" /></label>}
          <div className="modal-actions"><button type="button" className="cancel-btn" onClick={() => setModal(false)}>Cancel</button><button type="submit" className="primary-btn">{editingId === null ? "Add Equipment" : "Save Changes"}</button></div>
        </form>
      </div>}
      <AlertDialog
  open={deleteId !== null}
  onOpenChange={(open) => {
    if (!open) setDeleteId(null);
  }}
>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>
        Are you sure?
      </AlertDialogTitle>

      <AlertDialogDescription>
        Do you want to delete this equipment?
        This action cannot be undone.
      </AlertDialogDescription>
    </AlertDialogHeader>

    <AlertDialogFooter>
      <AlertDialogCancel>
        Cancel
      </AlertDialogCancel>

      <AlertDialogAction
        className="bg-red-600 hover:bg-red-700"
        onClick={() => {
          if (deleteId !== null) {
            setItems((prev) =>
              prev.filter((item) => item.id !== deleteId)
            );
          }
          setDeleteId(null);
        }}
      >
        Delete
      </AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
    </div>
  );
}
