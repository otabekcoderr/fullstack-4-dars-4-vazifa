// import users from "../data/Users";
// import "./UsersTable.css";
// import { useState } from "react";

// function UsersTable({ props }) {
//   let [del, setDelete] = useState(false);
//   const { name, lastname, id, job, age, address, image, role } = props;
//   return (
//     <tbody>
//       <tr>
//         <td>{id}</td>
//         <td>
//           <img
//             src={image}
//             alt={`${name} ${lastname}`}
//             className="user-avatar"
//           />
//         </td>
//         <td className="user-fullname">
//           {name} {lastname}
//         </td>
//         <td>{job}</td>
//         <td>{age}</td>
//         <td>{address}</td>
//         <td>
//           <span className={`role-badge badge-${role}`}>{role}</span>
//         </td>
//         <td>
//           <button type="button" className="btn btn-edit">
//             tahrirlash
//           </button>
//         </td>
//         <td>
//           <button
//             onClick={() => setDelete(true)}
//             type="button"
//             className="btn btn-delete"
//           >
//             O‘chirish
//           </button>
//           {del && users.filter((item) => item.id !== id)}
//         </td>
//       </tr>
//     </tbody>
//   );
// }

// export default UsersTable;
