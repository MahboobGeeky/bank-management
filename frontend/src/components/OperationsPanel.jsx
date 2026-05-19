import { ArrowRightLeft, Download, Upload } from "lucide-react";

export function OperationsPanel({
  accounts,
  selectedAccount,
  operation,
  setOperation,
  amount,
  setAmount,
  transferTo,
  setTransferTo,
  description,
  setDescription,
  onSubmit,
  busy,
}) {
  const otherAccounts = accounts.filter((account) => account.id !== selectedAccount?.id);

  return (
    <form className="panel operations" onSubmit={onSubmit}>
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Operations</p>
          <h2>{selectedAccount ? selectedAccount.holderName : "Select an Account"}</h2>
        </div>
      </div>

      <div className="segmented-control">
        <button type="button" className={operation === "deposit" ? "active" : ""} onClick={() => setOperation("deposit")}>
          <Download size={16} /> Deposit
        </button>
        <button type="button" className={operation === "withdraw" ? "active" : ""} onClick={() => setOperation("withdraw")}>
          <Upload size={16} /> Withdraw
        </button>
        <button type="button" className={operation === "transfer" ? "active" : ""} onClick={() => setOperation("transfer")}>
          <ArrowRightLeft size={16} /> Transfer
        </button>
      </div>

      <label>
        Amount
        <input
          required
          min="0.01"
          step="0.01"
          type="number"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
          placeholder="1000.00"
          disabled={!selectedAccount}
        />
      </label>

      {operation === "transfer" && (
        <label>
          Transfer to
          <select
            required
            value={transferTo}
            onChange={(event) => setTransferTo(event.target.value)}
            disabled={!selectedAccount || otherAccounts.length === 0}
          >
            <option value="">Choose destination</option>
            {otherAccounts.map((account) => (
              <option key={account.id} value={account.id}>
                {account.holderName} · {account.accountNumber}
              </option>
            ))}
          </select>
        </label>
      )}

      <label>
        Description
        <input
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Optional note"
          disabled={!selectedAccount}
        />
      </label>

      <button className="primary-action" type="submit" disabled={!selectedAccount || busy}>
        Submit
      </button>
    </form>
  );
}
