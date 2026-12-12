import users from "./data/Users.js";
import { useState } from "react";

function App() {
  let [del, setDelete] = useState(0);
  let [userAll, setUser] = useState(0);
  setUser(...users);
  setUser(users);
  function deleteUser(id) {
    setDelete(id);
    let index = users.findIndex((user) => user.id === del);
    if (index !== -1) {
      setUser(users.filter((item) => item.id !== index));
    }
  }
  return (
    <>
      <div className="users-container">
        <div className="table-card">
          <h2 className="section-title">Foydalanuvchilar ro‘yxati</h2>
          <div className="table-responsive">
            <table className="users-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Rasm</th>
                  <th>Ism Familiya</th>
                  <th>Kasbi</th>
                  <th>Yoshi</th>
                  <th>Manzili</th>
                  <th>Roli</th>
                  <th colSpan={2}>Amallar</th>
                </tr>
              </thead>
              <tbody>
                {new_arr.map((user) => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>
                      <img
                        src={user.image}
                        alt={`${user.name} ${user.lastname}`}
                        className="user-avatar"
                      />
                    </td>
                    <td className="user-fullname">
                      {user.name} {user.lastname}
                    </td>
                    <td>{user.job}</td>
                    <td>{user.age}</td>
                    <td>{user.address}</td>
                    <td>
                      <span className={`role-badge badge-${user.role}`}>
                        {user.role}
                      </span>
                    </td>
                    <td>
                      <button type="button" className="btn btn-edit">
                        tahrirlash
                      </button>
                    </td>
                    <td>
                      <button
                        onClick={() => deleteUser(user.id)}
                        type="button"
                        className="btn btn-delete"
                      >
                        O‘chirish
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
