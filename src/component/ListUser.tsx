import React from "react";
import { useSelector } from "react-redux";

export const ListUser = () => {
  const result = useSelector((state) => state.listUser);

  console.log(result);
  console.log(result[1].id);

  return (
    <div>
      <table>
        <thead>
          <tr>
            <th>Id</th>
            <th>Tên</th>
            <th>Giới tính</th>
            <th>Ngày sinh</th>
            <th>Địa chỉ</th>
            <th>Chức năng</th>
          </tr>
        </thead>
        <tbody>
          {result.map((e) => (
            <tr key={e.id}>
              <td>{e.id}</td>
              <td>{e.userName}</td>
              <td>{e.gender}</td>
              <td>{e.dateBirth}</td>
              <td>{e.address}</td>
              <td>
                <button>Sửa</button>
                <button>Xoá</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
