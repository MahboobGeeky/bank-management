import { ArrowDownLeft, ArrowRightLeft, ArrowUpRight } from "lucide-react";

const money = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
});

const icons = {
  DEPOSIT: ArrowDownLeft,
  WITHDRAWAL: ArrowUpRight,
  TRANSFER: ArrowRightLeft,
};

export function Transactions({ transactions }) {
  return (
    <section className="panel transactions">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Ledger</p>
          <h2>Recent Transactions</h2>
        </div>
      </div>

      {!transactions.length && <div className="empty-state">Transactions will appear here after account activity.</div>}

      <div className="transaction-list">
        {transactions.map((transaction) => {
          const Icon = icons[transaction.type] || ArrowRightLeft;
          return (
            <div className="transaction-row" key={transaction.id}>
              <span className={`transaction-icon ${transaction.type.toLowerCase()}`}>
                <Icon size={18} />
              </span>
              <span>
                <strong>{transaction.description || transaction.type}</strong>
                <small>{transaction.createdAt ? new Date(transaction.createdAt).toLocaleString() : "Just now"}</small>
              </span>
              <span className="transaction-amount">{money.format(Number(transaction.amount || 0))}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
