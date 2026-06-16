import { useState, useEffect, useContext } from "react";
import { AuthContext } from "../context/authContext";
import API from "../services/api";

function UserDropdown({ onChange }) {
  const { user } = useContext(AuthContext);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    if (user?.role === "admin") {
      API.get("/auth/users").then(res => setUsers(res.data));
      onChange && onChange("all");  
    }
  }, [user]);
   
 // only show for admin
  if (user?.role !== "admin") return null; 

  const handleChange = (e) => {
    const val = e.target.value;
    if (val === "all") {
      localStorage.removeItem("target_user_id");
    } else {
      localStorage.setItem("target_user_id", val);
    }
    onChange && onChange(val);  // (tells parent to re-fetch)
  };

  return (
    <div className="mb-3 d-flex align-items-center gap-2">
      <label className="text-white fw-bold">Viewing:</label>
      <select
        className="form-select w-auto"
        onChange={handleChange}
        defaultValue="all"
      >
        <option value="all">All Users</option>
        {users.map(u => (
          <option key={u.id} value={u.id}>{u.username}</option>
        ))}
      </select>
    </div>
  );
}

export default UserDropdown;