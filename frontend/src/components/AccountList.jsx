import { CreditCard, Trash2 } from "lucide-react";

const money = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
});

export function AccountList({ accounts, selectedId, onSelect, onDelete }) {
  if (!accounts.length) {
    return <div className="empty-state">No accounts yet. Create the first customer account to begin.</div>;
  }

  return (
    <div className="account-list">
      {accounts.map((account) => (
        <div key={account.id} className={`account-row ${selectedId === account.id ? "selected" : ""}`}>
          <button className="account-select" type="button" onClick={() => onSelect(account.id)}>
            <span className="account-icon">
              <CreditCard size={18} />
            </span>
            <span className="account-main">
              <strong>{account.holderName}</strong>
              <small>{account.accountNumber} · {account.accountType}</small>
            </span>
            <span className="balance">{money.format(Number(account.balance || 0))}</span>
          </button>
          <button className="delete-action" type="button" title="Delete account" onClick={() => onDelete(account.id)}>
            <Trash2 size={16} />
          </button>
        </div>
      ))}
    </div>
  );
}
