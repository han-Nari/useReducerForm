import React, { useEffect, useReducer, useState } from "react";

const initialState = {
  form: {
    name: "",
    email: "",
    subs: false,
  },

  users: [],
};

const formReducer = (state, action) => {
  switch (action.type) {
    case "input_field":
      return {
        ...state,
        form: {
          ...state.form,
          [action.field]: action.value,
        },
      };
    case "submit":
      return {
        ...state,
        users: [...state.users, state.form],
        form: { name: "", email: "", subs: false },
      };
    default:
      return state;
  }
};

const init = () => {
  const saved = localStorage.getItem("items");
  return saved
    ? { form: { name: "", email: "", subs: false }, users: JSON.parse(saved) }
    : initialState; 
};

export default function LoginForm() {
  const [state, dispatch] = useReducer(formReducer, initialState, init);

  useEffect(() => {
    localStorage.setItem("items", JSON.stringify(state.users));
  }, [state.users]);

  const handleInput = (e) => {
    const { name, type, value, checked } = e.target;
    dispatch({
      type: "input_field",
      field: name,
      value: type === "checkbox" ? checked : value,
    });
  };

  const submitForm = (e) => {
    e.preventDefault();
    if (state.form.name.trim() != "" && state.form.email.trim() != "") {
      dispatch({ type: "submit" });
    }
  };
  return (
    <>
      <form onSubmit={submitForm}>
        <input
          name="name"
          value={state.form.name}
          onChange={handleInput}
          type="text"
          placeholder="Enter name"
        />
        <input
          name="email"
          value={state.form.email}
          onChange={handleInput}
          type="text"
          placeholder="Enter email"
        />
        <input
          type="checkbox"
          name="subs"
          checked={state.form.subs}
          onChange={handleInput}
        />

        <button type="submit">Submit</button>
      </form>

      <ul>
        {state.users.map((item, id) => (
          <li key={id}>
            {item.name} {item.email}
            {item.subs ? " subs" : " not sub"}
          </li>
        ))}
      </ul>
    </>
  );
}
