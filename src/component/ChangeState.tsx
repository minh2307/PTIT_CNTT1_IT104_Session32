import React from "react";
import { useSelector, useDispatch } from "react-redux";

const ChangeState = () => {
  const company = useSelector((state) => state.changeState);
  const dispatch = useDispatch();

  const handleChange = () => {
    dispatch({ type: "CHANGE_COMPANY" });
  };

  return (
    <div>
      <h2>{company}</h2>
      <button onClick={handleChange}>Change state</button>
    </div>
  );
};

export default ChangeState;
