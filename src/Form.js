import Accepted from "./AcceptedForm";
import { useState } from "react";

export default function Form() {
  const [errorMessage, setErrorMessage] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const [formState, setFormState] = useState({
    name: "",
    phoneNumber: "",
    age: "",
    isEmployee: false,
    salary: "",
  });

  function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage(null);

    const { age, phoneNumber } = formState;

    if (age < 20 || age > 40) {
      setErrorMessage("Please enter a valid age (20–40).");
      setShowModal(true);
      return;
    }

    if (phoneNumber.length !== 9) {
      setErrorMessage("Phone number must be exactly 9 digits.");
      setShowModal(true);
      return;
    }

    setShowModal(true);
  }

  return (
    <div
      onClick={() => {
        if (showModal) setShowModal(false);
      }}
    >
      <form
        className="form1"
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
      >
        <h1>Login Form</h1>
        <hr />

        <label>Name</label>
        <input
          type="text"
          value={formState.name}
          onChange={(e) => setFormState({ ...formState, name: e.target.value })}
        />

        <label>Phone Number</label>
        <input
          type="text"
          value={formState.phoneNumber}
          onChange={(e) =>
            setFormState({ ...formState, phoneNumber: e.target.value })
          }
        />

        <label>Age</label>
        <input
          type="number"
          min={18}
          max={40}
          value={formState.age}
          onChange={(e) => setFormState({ ...formState, age: e.target.value })}
        />

        <label>Are you an employee?</label>
        <input
          type="checkbox"
          checked={formState.isEmployee}
          onChange={(e) =>
            setFormState({
              ...formState,
              isEmployee: e.target.checked,
            })
          }
        />

        <label>Salary</label>
        <select
          value={formState.salary}
          onChange={(e) =>
            setFormState({ ...formState, salary: e.target.value })
          }
        >
          <option value="">Select salary</option>
          <option value="4000">$4,000</option>
          <option value="5000">$5,000</option>
          <option value="8000">$8,000</option>
        </select>

        <button
          type="submit"
          disabled={!formState.name || !formState.phoneNumber || !formState.age}
        >
          Submit
        </button>
      </form>

      <Accepted error={errorMessage} isVisible={showModal} />
    </div>
  );
}
