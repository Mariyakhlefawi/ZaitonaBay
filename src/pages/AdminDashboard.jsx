
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
const API_URL = "https://zaitonabay-production.up.railway.app/api";

function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [places, setPlaces] = useState([]);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    description: "",
    category: "restaurant",
    location: "",
    image: ""
  });

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`
  };

  const loadPlaces = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL}/places`);

      if (!response.ok) throw new Error("Could not load places");

      const data = await response.json();
      setPlaces(data);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const loadMessages = async () => {
    try {
      const response = await fetch(`${API_URL}/contact`, {
        headers
      });

      if (!response.ok) throw new Error("Could not load messages");

      const data = await response.json();
      setMessages(data);
      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    if (user?.role === "admin" && token) {
      loadPlaces();
      loadMessages();
    }
  }, []);

  const resetForm = () => {
    setForm({
      name: "",
      description: "",
      category: "restaurant",
      location: "",
      image: ""
    });
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const url = editingId
        ? `${API_URL}/places/${editingId}`
        : `${API_URL}/places`;

      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers,
        body: JSON.stringify(form)
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.message);

      resetForm();
      await loadPlaces();
      setActiveTab("places");
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = (place) => {
    setForm({
      name: place.name || "",
      description: place.description || "",
      category: place.category || "restaurant",
      location: place.location || "",
      image: place.image || ""
    });

    setEditingId(place.id);
    setActiveTab("add");
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this place?")) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/places/${id}`, {
        method: "DELETE",
        headers
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.message);

      await loadPlaces();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (!token || user?.role !== "admin") {
    return (
      <div style={styles.accessDenied}>
        <h2>Access Denied</h2>
        <p>Only administrators can access this page.</p>
       <Link to="/login">Go to Login</Link>
      </div>
    );
  }

  const filteredPlaces = places.filter((place) => {
    if (activeTab === "restaurants") return place.category === "restaurant";
    if (activeTab === "hotels") return place.category === "hotel";
    if (activeTab === "tourist") return place.category === "tourist";
    return true;
  });

  return (
    <div style={styles.container}>
      <aside style={styles.sidebar}>
        <h2 style={styles.logo}>Zaituna<span>Bay</span></h2>
        <p style={styles.adminLabel}>ADMIN PANEL</p>

        {[
          ["overview", "Overview"],
          ["places", "All Places"],
          ["restaurants", "Restaurants"],
          ["hotels", "Hotels"],
          ["tourist", "Tourist Attractions"],
          ["add", "Add New Place"],
          ["messages", "Contact Messages"]
        ].map(([id, label]) => (
          <button
            key={id}
            onClick={() => {
              setActiveTab(id);
              setError("");
              if (id === "add") resetForm();
              if (id === "messages") loadMessages();
            }}
            style={{
              ...styles.navButton,
              ...(activeTab === id ? styles.activeNav : {})
            }}
          >
            {label}
          </button>
        ))}

        <button onClick={handleLogout} style={styles.logout}>
          Logout
        </button>
      </aside>

      <main style={styles.main}>
        <header style={styles.header}>
          <div>
            <h1 style={styles.heading}>
              {activeTab === "overview" ? "Dashboard Overview" : 
               activeTab === "add" ? (editingId ? "Edit Place" : "Add New Place") :
               activeTab === "messages" ? "Contact Messages" :
               activeTab === "tourist" ? "Tourist Attractions" :
               activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
            </h1>
            <p style={styles.subtitle}>Welcome back, {user.name || "Admin"}</p>
          </div>
          <span style={styles.adminBadge}>Administrator</span>
        </header>

        {error && <p style={styles.error}>{error}</p>}

        {activeTab === "overview" && (
          <>
            <div style={styles.cards}>
              <div style={styles.card}>
                <p>Total Places</p>
                <h2>{places.length}</h2>
              </div>
              <div style={styles.card}>
                <p>Restaurants</p>
                <h2>{places.filter(p => p.category === "restaurant").length}</h2>
              </div>
              <div style={styles.card}>
                <p>Hotels</p>
                <h2>{places.filter(p => p.category === "hotel").length}</h2>
              </div>
              <div style={styles.card}>
                <p>Tourist Attractions</p>
                <h2>{places.filter(p => p.category === "tourist").length}</h2>
              </div>
              <div style={styles.card}>
                <p>Contact Messages</p>
                <h2>{messages.length}</h2>
              </div>
            </div>

            <section style={styles.section}>
              <h2>Recent Places</h2>
              {places.slice(0, 5).map(place => (
                <div key={place.id} style={styles.listItem}>
                  <div>
                    <strong>{place.name}</strong>
                    <p>{place.category} · {place.location}</p>
                  </div>
                  <button style={styles.smallButton} onClick={() => handleEdit(place)}>
                    Edit
                  </button>
                </div>
              ))}
              {places.length === 0 && <p>No places available yet.</p>}
            </section>
          </>
        )}

        {["places", "restaurants", "hotels", "tourist"].includes(activeTab) && (
          <section style={styles.section}>
            <div style={styles.sectionHeader}>
              <h2>Manage Places</h2>
              <button style={styles.primaryButton} onClick={() => {
                resetForm();
                setActiveTab("add");
              }}>
                + Add Place
              </button>
            </div>

            {loading ? <p>Loading places...</p> : (
              <div style={styles.tableWrapper}>
                <table style={styles.table}>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Category</th>
                      <th>Location</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredPlaces.map(place => (
                      <tr key={place.id}>
                        <td>{place.name}</td>
                        <td>{place.category}</td>
                        <td>{place.location}</td>
                        <td>
                          <button style={styles.smallButton} onClick={() => handleEdit(place)}>
                            Edit
                          </button>
                          <button style={styles.deleteButton} onClick={() => handleDelete(place.id)}>
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {filteredPlaces.length === 0 && <p>No places found.</p>}
              </div>
            )}
          </section>
        )}

        {activeTab === "add" && (
          <section style={styles.section}>
            <h2>{editingId ? "Update Place" : "Create New Place"}</h2>

            <form onSubmit={handleSubmit} style={styles.form}>
              <label>Place Name</label>
              <input
                required
                value={form.name}
                onChange={e => setForm({...form, name: e.target.value})}
                style={styles.input}
                placeholder="Enter place name"
              />

              <label>Description</label>
              <textarea
                required
                value={form.description}
                onChange={e => setForm({...form, description: e.target.value})}
                style={styles.textarea}
                placeholder="Enter description"
              />

              <label>Category</label>
              <select
                value={form.category}
                onChange={e => setForm({...form, category: e.target.value})}
                style={styles.input}
              >
                <option value="restaurant">Restaurant</option>
                <option value="hotel">Hotel</option>
                <option value="tourist">Tourist Attraction</option>
              </select>

              <label>Location</label>
              <input
                required
                value={form.location}
                onChange={e => setForm({...form, location: e.target.value})}
                style={styles.input}
                placeholder="Enter location"
              />

              <label>Image URL (optional)</label>
              <input
                value={form.image}
                onChange={e => setForm({...form, image: e.target.value})}
                style={styles.input}
                placeholder="https://example.com/image.jpg"
              />

              <div style={styles.formActions}>
                <button type="submit" style={styles.primaryButton}>
                  {editingId ? "Save Changes" : "Add Place"}
                </button>
                <button type="button" style={styles.cancelButton} onClick={resetForm}>
                  Clear
                </button>
              </div>
            </form>
          </section>
        )}

        {activeTab === "messages" && (
          <section style={styles.section}>
            <h2>Contact Messages</h2>
            {messages.length === 0 ? (
              <p>No messages available.</p>
            ) : messages.map(message => (
              <div key={message.id} style={styles.messageCard}>
                <strong>{message.name}</strong>
                <p>{message.email}</p>
                <p>{message.message}</p>
              </div>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    minHeight: "100vh",
    background: "#f5f6f8",
    fontFamily: "Arial, sans-serif",
    color: "#263238"
  },
  sidebar: {
    width: "250px",
    background: "#173d36",
    color: "white",
    padding: "30px 18px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    boxSizing: "border-box"
  },
  logo: { fontSize: "25px", margin: "0 0 20px" },
  adminLabel: { color: "#b9d1c5", fontSize: "12px", letterSpacing: "2px" },
  navButton: {
    background: "transparent",
    color: "white",
    border: "none",
    padding: "13px",
    textAlign: "left",
    cursor: "pointer",
    borderRadius: "7px",
    fontSize: "14px"
  },
  activeNav: { background: "#2c6256" },
  logout: {
    marginTop: "auto",
    padding: "12px",
    background: "#a94442",
    color: "white",
    border: "none",
    borderRadius: "7px",
    cursor: "pointer"
  },
  main: { flex: 1, padding: "35px", minWidth: 0 },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "30px",
    gap: "15px"
  },
  heading: { margin: 0, fontSize: "28px" },
  subtitle: { color: "#718096" },
  adminBadge: {
    background: "#dceee7",
    color: "#23634e",
    padding: "10px 15px",
    borderRadius: "20px",
    fontSize: "13px"
  },
  cards: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
    gap: "18px",
    marginBottom: "30px"
  },
  card: {
    background: "white",
    padding: "22px",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.04)"
  },
  section: {
    background: "white",
    padding: "25px",
    borderRadius: "12px",
    marginBottom: "25px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.04)"
  },
  sectionHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "15px",
    marginBottom: "20px"
  },
  primaryButton: {
    background: "#23634e",
    color: "white",
    border: "none",
    borderRadius: "7px",
    padding: "12px 18px",
    cursor: "pointer"
  },
  smallButton: {
    background: "#e3eee9",
    color: "#23634e",
    border: "none",
    borderRadius: "5px",
    padding: "7px 12px",
    cursor: "pointer",
    marginRight: "7px"
  },
  deleteButton: {
    background: "#fce8e8",
    color: "#b83232",
    border: "none",
    borderRadius: "5px",
    padding: "7px 12px",
    cursor: "pointer"
  },
  tableWrapper: { overflowX: "auto" },
  table: { width: "100%", borderCollapse: "collapse", textAlign: "left" },
  listItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 0",
    borderBottom: "1px solid #eee"
  },
  form: { display: "flex", flexDirection: "column", gap: "10px", maxWidth: "650px" },
  input: {
    padding: "12px",
    border: "1px solid #ddd",
    borderRadius: "6px",
    marginBottom: "12px"
  },
  textarea: {
    padding: "12px",
    border: "1px solid #ddd",
    borderRadius: "6px",
    minHeight: "110px",
    marginBottom: "12px"
  },
  formActions: { display: "flex", gap: "10px", marginTop: "10px" },
  cancelButton: {
    background: "#e5e7eb",
    color: "#333",
    border: "none",
    borderRadius: "7px",
    padding: "12px 18px",
    cursor: "pointer"
  },
  messageCard: {
    border: "1px solid #eee",
    borderRadius: "8px",
    padding: "18px",
    marginTop: "15px"
  },
  error: {
    background: "#fee2e2",
    color: "#991b1b",
    padding: "12px",
    borderRadius: "7px"
  },
  accessDenied: {
    textAlign: "center",
    padding: "100px 20px",
    fontFamily: "Arial, sans-serif"
  }
};

export default AdminDashboard;
