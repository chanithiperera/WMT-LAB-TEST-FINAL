import { useState } from "react";

function ItemForm({ initialValues, onSubmit, submitText }) {
  const [formData, setFormData] = useState(
    initialValues || {
      name: "",
      category: "",
      price: "",
      serial_number: "",
      discount: "",
      manufacture_country: "",
    }
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      price: Number(formData.price),
    });
  };

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h2>{submitText}</h2>

      <label>Item Name</label>
      <input name="name" value={formData.name} onChange={handleChange} required />

      <label>Category</label>
      <input name="category" value={formData.category} onChange={handleChange} required />

      <label>Price</label>
      <input
        type="number"
        name="price"
        value={formData.price}
        onChange={handleChange}
        required
      />

      <label>Serial Number</label>
      <input name="serial_number" value={formData.serial_number} onChange={handleChange} required />

      <label>Discount</label>
      <input name="discount" value={formData.discount} onChange={handleChange} required />

      <label>Manufacture Country</label>
      <input name="manufacture_country" value={formData.manufacture_country} onChange={handleChange} required />

      <button className="btn primary" type="submit">{submitText}</button>
    </form>
  );
}

export default ItemForm;
