import React, { useEffect, useState } from "react";
import axios from "axios";
import { Mail, Phone, Building2, Calendar, RefreshCw, Inbox } from "lucide-react";
import { Link } from "react-router-dom";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const Admin = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API}/inquiries`);
      setItems(res.data);
      setError(null);
    } catch (e) {
      setError("Failed to load inquiries.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  return (
    <div data-testid="admin-page" className="min-h-screen bg-vk-cream py-12 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap items-center justify-between mb-8 gap-4">
          <div>
            <Link to="/" data-testid="admin-back-link" className="text-vk-orange text-sm font-bold uppercase tracking-wider hover:underline">
              ← Back to Site
            </Link>
            <h1 className="text-4xl lg:text-5xl font-black mt-2" style={{ fontFamily: "Montserrat" }}>
              Training Inquiries
            </h1>
            <p className="text-vk-brown/70 mt-2">Leads submitted via the website inquiry form.</p>
          </div>
          <button
            data-testid="admin-refresh-button"
            onClick={fetchAll}
            className="btn-primary"
            disabled={loading}
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white p-6 rounded-lg border border-vk-cream-deep" data-testid="admin-stat-total">
            <div className="text-xs uppercase tracking-wider text-vk-brown/60 font-bold">Total Inquiries</div>
            <div className="text-4xl font-black text-vk-orange mt-2" style={{ fontFamily: "Montserrat" }}>
              {items.length}
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg border border-vk-cream-deep" data-testid="admin-stat-companies">
            <div className="text-xs uppercase tracking-wider text-vk-brown/60 font-bold">From Companies</div>
            <div className="text-4xl font-black text-vk-orange mt-2" style={{ fontFamily: "Montserrat" }}>
              {items.filter(i => i.company).length}
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg border border-vk-cream-deep" data-testid="admin-stat-recent">
            <div className="text-xs uppercase tracking-wider text-vk-brown/60 font-bold">Last 7 Days</div>
            <div className="text-4xl font-black text-vk-orange mt-2" style={{ fontFamily: "Montserrat" }}>
              {items.filter(i => {
                const d = new Date(i.created_at);
                return (Date.now() - d.getTime()) < 7 * 24 * 60 * 60 * 1000;
              }).length}
            </div>
          </div>
        </div>

        {error && <div className="bg-red-50 text-red-700 px-4 py-3 rounded mb-6" data-testid="admin-error">{error}</div>}

        {!loading && items.length === 0 && (
          <div className="bg-white p-12 rounded-lg border border-vk-cream-deep text-center" data-testid="admin-empty">
            <Inbox className="text-vk-orange mx-auto mb-3" size={48} />
            <h3 className="text-xl font-black mb-1">No inquiries yet</h3>
            <p className="text-vk-brown/60 text-sm">When visitors submit the form, they&apos;ll appear here.</p>
          </div>
        )}

        <div className="space-y-4">
          {items.map((it) => (
            <div
              key={it.id}
              data-testid={`inquiry-row-${it.id}`}
              className="bg-white rounded-lg border border-vk-cream-deep p-6 hover:shadow-lg transition"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-xl font-black" style={{ fontFamily: "Montserrat" }}>{it.name}</h3>
                  {it.company && (
                    <div className="flex items-center gap-1.5 text-vk-brown/70 text-sm mt-1">
                      <Building2 size={14} /> {it.company}
                    </div>
                  )}
                </div>
                <div className="text-xs text-vk-brown/60 flex items-center gap-1.5">
                  <Calendar size={12} />
                  {new Date(it.created_at).toLocaleString()}
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-3 text-sm mb-3">
                <a href={`mailto:${it.email}`} className="flex items-center gap-2 text-vk-brown hover:text-vk-orange">
                  <Mail size={14} className="text-vk-orange" /> {it.email}
                </a>
                {it.phone && (
                  <a href={`tel:${it.phone}`} className="flex items-center gap-2 text-vk-brown hover:text-vk-orange">
                    <Phone size={14} className="text-vk-orange" /> {it.phone}
                  </a>
                )}
              </div>
              <div className="flex flex-wrap gap-2 mb-3">
                {it.training_interest && (
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-vk-orange/10 text-vk-orange uppercase tracking-wider">
                    {it.training_interest}
                  </span>
                )}
                {it.mode && (
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-vk-brown/10 text-vk-brown uppercase tracking-wider">
                    {it.mode}
                  </span>
                )}
                {it.participants && (
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-vk-cream-deep text-vk-brown uppercase tracking-wider">
                    {it.participants} pax
                  </span>
                )}
              </div>
              {it.message && (
                <p className="text-vk-brown/80 text-sm leading-relaxed bg-vk-cream/60 p-3 rounded">
                  {it.message}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Admin;
