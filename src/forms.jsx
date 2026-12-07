import { useState } from "react";

export default function ProfileForm() {
  const [form, setForm] = useState({
    name: "",
    role: "designer",
    subscribe: false,
  });

  function handleChange(event) {
    const { name, value, type, checked } = event.target;

    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    console.log(form);
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Name
        <input
          name="name"
          type="text"
          value={form.name}
          onChange={handleChange}
        />
      </label>

      <label>
        Role
        <select name="role" value={form.role} onChange={handleChange}>
          <option value="designer">Designer</option>
          <option value="developer">Developer</option>
          <option value="manager">Manager</option>
        </select>
      </label>

      <label>
        <input
          name="subscribe"
          type="checkbox"
          checked={form.subscribe}
          onChange={handleChange}
        />
        Subscribe to updates
      </label>

      <button type="submit">Submit</button>

      <pre>{JSON.stringify(form, null, 2)}</pre>
    </form>
  );
}