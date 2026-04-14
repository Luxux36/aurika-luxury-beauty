import React, { useState, useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { setAuthTokenGetter, getListServicesQueryKey, getListTestimonialsQueryKey, getGetContactQueryKey } from "@workspace/api-client-react";
import {
  useListServices,
  useListTestimonials,
  useGetContact,
  useCreateService,
  useUpdateService,
  useDeleteService,
  useCreateTestimonial,
  useUpdateTestimonial,
  useDeleteTestimonial,
  useUpdateContact,
} from "@workspace/api-client-react";
import type { Service, Testimonial, ContactInfo } from "@workspace/api-client-react";
import { LogIn, LogOut, Plus, Pencil, Trash2, Save, X, Star, Phone, MapPin, Clock, Facebook } from "lucide-react";

const STORAGE_KEY = "aurika_admin_token";

function getStoredToken() {
  return localStorage.getItem(STORAGE_KEY);
}

function storeToken(token: string) {
  localStorage.setItem(STORAGE_KEY, token);
  setAuthTokenGetter(() => getStoredToken());
}

function clearToken() {
  localStorage.removeItem(STORAGE_KEY);
  setAuthTokenGetter(null);
}

// ── Login ────────────────────────────────────────────────────────────────────

function LoginPage({ onLogin }: { onLogin: () => void }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        setError("Neteisingas slaptažodis");
        return;
      }
      const data = await res.json();
      storeToken(data.token);
      onLogin();
    } catch {
      setError("Prisijungimo klaida. Bandykite dar kartą.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-warm-white flex items-center justify-center px-4">
      <div className="bg-white shadow-lg p-10 w-full max-w-md">
        <h1 className="font-serif text-3xl text-charcoal mb-2">Admin</h1>
        <p className="text-charcoal/60 mb-8 text-sm">Grožio Studija Aurika</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-charcoal mb-1">Slaptažodis</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-charcoal/20 px-4 py-3 focus:outline-none focus:border-primary text-charcoal"
              placeholder="••••••••"
              required
            />
          </div>
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary text-white py-3 uppercase tracking-widest text-sm hover:bg-gold transition-colors flex items-center justify-center gap-2"
          >
            <LogIn className="w-4 h-4" />
            {loading ? "Jungiamasi..." : "Prisijungti"}
          </button>
        </form>
      </div>
    </div>
  );
}

// ── Services Tab ─────────────────────────────────────────────────────────────

function ServicesTab() {
  const qc = useQueryClient();
  const { data: services = [], isLoading } = useListServices();
  const createService = useCreateService();
  const updateService = useUpdateService();
  const deleteService = useDeleteService();

  const [editing, setEditing] = useState<Service | null>(null);
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ title: "", description: "", price: "", sortOrder: 0 });

  function openAdd() {
    setAdding(true);
    setEditing(null);
    setForm({ title: "", description: "", price: "", sortOrder: services.length });
  }

  function openEdit(s: Service) {
    setEditing(s);
    setAdding(false);
    setForm({ title: s.title, description: s.description ?? "", price: s.price, sortOrder: s.sortOrder });
  }

  function closeForm() {
    setAdding(false);
    setEditing(null);
  }

  async function handleSave() {
    const payload = { title: form.title, description: form.description || null, price: form.price, sortOrder: form.sortOrder };
    if (adding) {
      await createService.mutateAsync({ data: payload });
    } else if (editing) {
      await updateService.mutateAsync({ id: editing.id, data: payload });
    }
    qc.invalidateQueries({ queryKey: getListServicesQueryKey() });
    closeForm();
  }

  async function handleDelete(id: number) {
    if (!confirm("Ištrinti šią paslaugą?")) return;
    await deleteService.mutateAsync({ id });
    qc.invalidateQueries({ queryKey: getListServicesQueryKey() });
  }

  if (isLoading) return <div className="py-12 text-center text-charcoal/50">Kraunama...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="font-serif text-2xl text-charcoal">Paslaugos</h2>
        <button onClick={openAdd} className="flex items-center gap-2 bg-primary text-white px-4 py-2 text-sm uppercase tracking-wider hover:bg-gold transition-colors">
          <Plus className="w-4 h-4" /> Pridėti
        </button>
      </div>

      {(adding || editing) && (
        <div className="bg-ivory border border-charcoal/10 p-6 mb-6">
          <h3 className="font-serif text-lg text-charcoal mb-4">{adding ? "Nauja paslauga" : "Redaguoti"}</h3>
          <div className="grid gap-4">
            <div>
              <label className="block text-sm text-charcoal/70 mb-1">Pavadinimas *</label>
              <input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                className="w-full border border-charcoal/20 px-3 py-2 focus:outline-none focus:border-primary" />
            </div>
            <div>
              <label className="block text-sm text-charcoal/70 mb-1">Aprašymas (neprivaloma)</label>
              <input value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                className="w-full border border-charcoal/20 px-3 py-2 focus:outline-none focus:border-primary" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-charcoal/70 mb-1">Kaina *</label>
                <input value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))}
                  placeholder="Nuo €15"
                  className="w-full border border-charcoal/20 px-3 py-2 focus:outline-none focus:border-primary" />
              </div>
              <div>
                <label className="block text-sm text-charcoal/70 mb-1">Eilės tvarka</label>
                <input type="number" value={form.sortOrder} onChange={e => setForm(f => ({ ...f, sortOrder: parseInt(e.target.value) || 0 }))}
                  className="w-full border border-charcoal/20 px-3 py-2 focus:outline-none focus:border-primary" />
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <button onClick={handleSave} className="flex items-center gap-2 bg-primary text-white px-4 py-2 text-sm hover:bg-gold transition-colors">
                <Save className="w-4 h-4" /> Išsaugoti
              </button>
              <button onClick={closeForm} className="flex items-center gap-2 border border-charcoal/20 text-charcoal px-4 py-2 text-sm hover:border-charcoal transition-colors">
                <X className="w-4 h-4" /> Atšaukti
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-2">
        {services.map(s => (
          <div key={s.id} className="flex items-center justify-between bg-white border border-charcoal/10 px-5 py-4">
            <div>
              <span className="font-serif text-charcoal">{s.title}</span>
              {s.description && <span className="text-charcoal/50 text-sm ml-3">{s.description}</span>}
            </div>
            <div className="flex items-center gap-4">
              <span className="text-primary font-serif italic">{s.price}</span>
              <button onClick={() => openEdit(s)} className="text-charcoal/40 hover:text-primary transition-colors"><Pencil className="w-4 h-4" /></button>
              <button onClick={() => handleDelete(s.id)} className="text-charcoal/40 hover:text-red-500 transition-colors"><Trash2 className="w-4 h-4" /></button>
            </div>
          </div>
        ))}
        {services.length === 0 && (
          <div className="text-center py-12 text-charcoal/40 border border-dashed border-charcoal/20">
            Nėra paslaugų. Pridėkite pirmą.
          </div>
        )}
      </div>
    </div>
  );
}

// ── Testimonials Tab ──────────────────────────────────────────────────────────

function TestimonialsTab() {
  const qc = useQueryClient();
  const { data: testimonials = [], isLoading } = useListTestimonials();
  const createTestimonial = useCreateTestimonial();
  const updateTestimonial = useUpdateTestimonial();
  const deleteTestimonial = useDeleteTestimonial();

  const [editing, setEditing] = useState<Testimonial | null>(null);
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ name: "", text: "", rating: 5, sortOrder: 0 });

  function openAdd() {
    setAdding(true);
    setEditing(null);
    setForm({ name: "", text: "", rating: 5, sortOrder: testimonials.length });
  }

  function openEdit(t: Testimonial) {
    setEditing(t);
    setAdding(false);
    setForm({ name: t.name, text: t.text, rating: t.rating, sortOrder: t.sortOrder });
  }

  function closeForm() {
    setAdding(false);
    setEditing(null);
  }

  async function handleSave() {
    const payload = { name: form.name, text: form.text, rating: form.rating, sortOrder: form.sortOrder };
    if (adding) {
      await createTestimonial.mutateAsync({ data: payload });
    } else if (editing) {
      await updateTestimonial.mutateAsync({ id: editing.id, data: payload });
    }
    qc.invalidateQueries({ queryKey: getListTestimonialsQueryKey() });
    closeForm();
  }

  async function handleDelete(id: number) {
    if (!confirm("Ištrinti šį atsiliepimą?")) return;
    await deleteTestimonial.mutateAsync({ id });
    qc.invalidateQueries({ queryKey: getListTestimonialsQueryKey() });
  }

  if (isLoading) return <div className="py-12 text-center text-charcoal/50">Kraunama...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="font-serif text-2xl text-charcoal">Atsiliepimai</h2>
        <button onClick={openAdd} className="flex items-center gap-2 bg-primary text-white px-4 py-2 text-sm uppercase tracking-wider hover:bg-gold transition-colors">
          <Plus className="w-4 h-4" /> Pridėti
        </button>
      </div>

      {(adding || editing) && (
        <div className="bg-ivory border border-charcoal/10 p-6 mb-6">
          <h3 className="font-serif text-lg text-charcoal mb-4">{adding ? "Naujas atsiliepimas" : "Redaguoti"}</h3>
          <div className="grid gap-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-charcoal/70 mb-1">Vardas *</label>
                <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  className="w-full border border-charcoal/20 px-3 py-2 focus:outline-none focus:border-primary" />
              </div>
              <div>
                <label className="block text-sm text-charcoal/70 mb-1">Įvertinimas (1–5)</label>
                <div className="flex gap-1 mt-2">
                  {[1, 2, 3, 4, 5].map(n => (
                    <button key={n} type="button" onClick={() => setForm(f => ({ ...f, rating: n }))}
                      className={`w-8 h-8 text-lg ${n <= form.rating ? "text-gold" : "text-charcoal/20"}`}>
                      <Star className={`w-5 h-5 ${n <= form.rating ? "fill-gold text-gold" : "text-charcoal/20"}`} />
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div>
              <label className="block text-sm text-charcoal/70 mb-1">Atsiliepimas *</label>
              <textarea value={form.text} onChange={e => setForm(f => ({ ...f, text: e.target.value }))}
                rows={4}
                className="w-full border border-charcoal/20 px-3 py-2 focus:outline-none focus:border-primary resize-none" />
            </div>
            <div>
              <label className="block text-sm text-charcoal/70 mb-1">Eilės tvarka</label>
              <input type="number" value={form.sortOrder} onChange={e => setForm(f => ({ ...f, sortOrder: parseInt(e.target.value) || 0 }))}
                className="w-32 border border-charcoal/20 px-3 py-2 focus:outline-none focus:border-primary" />
            </div>
            <div className="flex gap-3 pt-2">
              <button onClick={handleSave} className="flex items-center gap-2 bg-primary text-white px-4 py-2 text-sm hover:bg-gold transition-colors">
                <Save className="w-4 h-4" /> Išsaugoti
              </button>
              <button onClick={closeForm} className="flex items-center gap-2 border border-charcoal/20 text-charcoal px-4 py-2 text-sm hover:border-charcoal transition-colors">
                <X className="w-4 h-4" /> Atšaukti
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {testimonials.map(t => (
          <div key={t.id} className="bg-white border border-charcoal/10 px-5 py-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-serif text-charcoal font-semibold">{t.name}</span>
                  <div className="flex text-gold">
                    {[...Array(t.rating)].map((_, i) => <Star key={i} className="w-3 h-3 fill-gold" />)}
                  </div>
                </div>
                <p className="text-charcoal/70 text-sm italic">"{t.text}"</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button onClick={() => openEdit(t)} className="text-charcoal/40 hover:text-primary transition-colors"><Pencil className="w-4 h-4" /></button>
                <button onClick={() => handleDelete(t.id)} className="text-charcoal/40 hover:text-red-500 transition-colors"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
          </div>
        ))}
        {testimonials.length === 0 && (
          <div className="text-center py-12 text-charcoal/40 border border-dashed border-charcoal/20">
            Nėra atsiliepimų. Pridėkite pirmą.
          </div>
        )}
      </div>
    </div>
  );
}

// ── Contact Tab ───────────────────────────────────────────────────────────────

function ContactTab() {
  const qc = useQueryClient();
  const { data: contact, isLoading } = useGetContact();
  const updateContact = useUpdateContact();
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    address: "",
    phone: "",
    hoursWeekday: "",
    hoursSaturday: "",
    facebookUrl: "",
  });

  useEffect(() => {
    if (contact) {
      setForm({
        address: contact.address,
        phone: contact.phone,
        hoursWeekday: contact.hoursWeekday,
        hoursSaturday: contact.hoursSaturday,
        facebookUrl: contact.facebookUrl,
      });
    }
  }, [contact]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    await updateContact.mutateAsync({ data: form });
    qc.invalidateQueries({ queryKey: getGetContactQueryKey() });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  if (isLoading) return <div className="py-12 text-center text-charcoal/50">Kraunama...</div>;

  return (
    <div>
      <h2 className="font-serif text-2xl text-charcoal mb-6">Kontaktai</h2>
      <form onSubmit={handleSave} className="max-w-lg space-y-5">
        <div>
          <label className="flex items-center gap-2 text-sm text-charcoal/70 mb-1"><MapPin className="w-4 h-4" /> Adresas</label>
          <input value={form.address} onChange={e => setForm(f => ({ ...f, address: e.target.value }))}
            className="w-full border border-charcoal/20 px-3 py-2 focus:outline-none focus:border-primary" />
        </div>
        <div>
          <label className="flex items-center gap-2 text-sm text-charcoal/70 mb-1"><Phone className="w-4 h-4" /> Telefono numeris</label>
          <input value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
            className="w-full border border-charcoal/20 px-3 py-2 focus:outline-none focus:border-primary" />
        </div>
        <div>
          <label className="flex items-center gap-2 text-sm text-charcoal/70 mb-1"><Clock className="w-4 h-4" /> Darbo laikas (I–V)</label>
          <input value={form.hoursWeekday} onChange={e => setForm(f => ({ ...f, hoursWeekday: e.target.value }))}
            placeholder="Pirmadienis–Penktadienis: 9:00–19:00"
            className="w-full border border-charcoal/20 px-3 py-2 focus:outline-none focus:border-primary" />
        </div>
        <div>
          <label className="flex items-center gap-2 text-sm text-charcoal/70 mb-1"><Clock className="w-4 h-4" /> Darbo laikas (VI)</label>
          <input value={form.hoursSaturday} onChange={e => setForm(f => ({ ...f, hoursSaturday: e.target.value }))}
            placeholder="Šeštadienis: 9:00–16:00"
            className="w-full border border-charcoal/20 px-3 py-2 focus:outline-none focus:border-primary" />
        </div>
        <div>
          <label className="flex items-center gap-2 text-sm text-charcoal/70 mb-1"><Facebook className="w-4 h-4" /> Facebook URL</label>
          <input value={form.facebookUrl} onChange={e => setForm(f => ({ ...f, facebookUrl: e.target.value }))}
            className="w-full border border-charcoal/20 px-3 py-2 focus:outline-none focus:border-primary" />
        </div>
        <div className="flex items-center gap-4 pt-2">
          <button type="submit"
            className="flex items-center gap-2 bg-primary text-white px-6 py-3 text-sm uppercase tracking-wider hover:bg-gold transition-colors">
            <Save className="w-4 h-4" /> Išsaugoti
          </button>
          {saved && <span className="text-green-600 text-sm">Išsaugota!</span>}
        </div>
      </form>
    </div>
  );
}

// ── Main Admin Page ───────────────────────────────────────────────────────────

type Tab = "services" | "testimonials" | "contact";

export default function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>("services");

  useEffect(() => {
    const token = getStoredToken();
    if (token) {
      setAuthTokenGetter(() => getStoredToken());
      setIsLoggedIn(true);
    }
  }, []);

  function handleLogout() {
    clearToken();
    setIsLoggedIn(false);
  }

  if (!isLoggedIn) {
    return <LoginPage onLogin={() => setIsLoggedIn(true)} />;
  }

  const tabs: { id: Tab; label: string }[] = [
    { id: "services", label: "Paslaugos" },
    { id: "testimonials", label: "Atsiliepimai" },
    { id: "contact", label: "Kontaktai" },
  ];

  return (
    <div className="min-h-screen bg-warm-white">
      {/* Admin Header */}
      <header className="bg-white border-b border-charcoal/10 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="font-serif text-xl text-charcoal">Aurika Admin</h1>
            <p className="text-charcoal/50 text-xs mt-0.5">Turinio valdymas</p>
          </div>
          <div className="flex items-center gap-4">
            <a href="/" className="text-charcoal/50 hover:text-primary transition-colors text-sm">
              ← Grįžti į svetainę
            </a>
            <button onClick={handleLogout}
              className="flex items-center gap-2 text-charcoal/60 hover:text-red-500 transition-colors text-sm border border-charcoal/20 px-3 py-1.5">
              <LogOut className="w-4 h-4" /> Atsijungti
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-8">
        {/* Tabs */}
        <div className="flex border-b border-charcoal/10 mb-8">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 text-sm uppercase tracking-wider transition-colors border-b-2 -mb-px ${
                activeTab === tab.id
                  ? "border-primary text-primary"
                  : "border-transparent text-charcoal/50 hover:text-charcoal"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === "services" && <ServicesTab />}
        {activeTab === "testimonials" && <TestimonialsTab />}
        {activeTab === "contact" && <ContactTab />}
      </div>
    </div>
  );
}
