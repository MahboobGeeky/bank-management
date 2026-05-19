import { Plus } from "lucide-react";

const defaultAccount = {
  holderName: "",
  email: "",
  phone: "",
  accountType: "SAVINGS",
  initialDeposit: "",
};

export function AccountForm({ form, setForm, onSubmit, busy }) {
  const update = (field, value) => setForm((current) => ({ ...current, [field]: value }));

  return (
    <form className="panel form-panel" onSubmit={onSubmit}>
      <div className="panel-heading">
        <div>
          <p className="eyebrow">New Account</p>
          <h2>Open Customer Account</h2>
        </div>
        <button className="icon-button filled" type="submit" disabled={busy} title="Create account">
          <Plus size={20} />
        </button>
      </div>

      <label>
        Holder name
        <input
          required
          value={form.holderName}
          onChange={(event) => update("holderName", event.target.value)}
          placeholder="Aarav Sharma"
        />
      </label>

      <label>
        Email
        <input
          required
          type="email"
          value={form.email}
          onChange={(event) => update("email", event.target.value)}
          placeholder="customer@example.com"
        />
      </label>

      <label>
        Phone
        <input
          required
          value={form.phone}
          onChange={(event) => update("phone", event.target.value)}
          placeholder="+91 98765 43210"
        />
      </label>

      <div className="row-fields">
        <label>
          Type
          <select value={form.accountType} onChange={(event) => update("accountType", event.target.value)}>
            <option value="SAVINGS">Savings</option>
            <option value="CURRENT">Current</option>
          </select>
        </label>

        <label>
          Initial deposit
          <input
            min="0"
            step="0.01"
            type="number"
            value={form.initialDeposit}
            onChange={(event) => update("initialDeposit", event.target.value)}
            placeholder="0.00"
          />
        </label>
      </div>

      <button className="primary-action" type="submit" disabled={busy}>
        Create Account
      </button>
    </form>
  );
}

export { defaultAccount };
