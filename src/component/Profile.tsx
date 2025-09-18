import React from "react";
import { useDispatch, useSelector } from "react-redux";

export const Profile = () => {
  const result = useSelector((state) => state.profile);

  const dispatch = useDispatch();
  console.log("Result: ", result);

  return (
    <div>
      <h2>Thông tin cá nhân</h2>
      <p>Id: {result.id}</p>
      <p>Họ và tên: {result.fullName}</p>
      <p>Giới tính: {result.sex}</p>
      <p>Ngày sinh: {result.birthDay}</p>
      <p>Địa chỉ: {result.address}</p>
    </div>
  );
};
