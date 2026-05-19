import { useEffect, useMemo, useState } from "react";
import { Building2, RefreshCcw } from "lucide-react";
import { AccountForm, defaultAccount } from "./components/AccountForm.jsx";
import { AccountList } from "./components/AccountList.jsx";
import { OperationsPanel } from "./components/OperationsPanel.jsx";
import { Transactions } from "./components/Transactions.jsx";
import { bankApi } from "./services/api.js";

const money = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
});

function toAmount(value) {
  return value === "" ? 0 : Number(value);
}

export default function App() {
  const [accounts, setAccounts] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [accountForm, setAccountForm] = useState(defaultAccount);
  const [operation, setOperation] = useState("deposit");
  const [amount, setAmount] = useState("");
  const [transferTo, setTransferTo] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  const selectedAccount = useMemo(
    () => accounts.find((account) => account.id === selectedId),
    [accounts, selectedId]
  );

  const totalBalance = accounts.reduce((sum, account) => sum + Number(account.balance || 0), 0);
  const activeAccounts = accounts.filter((account) => account.active).length;

  async function loadData() {
    setBusy(true);
    try {
      const [accountData, transactionData] = await Promise.all([
        bankApi.getAccounts(),
        bankApi.getRecentTransactions(),
      ]);
      setAccounts(accountData);
      setTransactions(transactionData);
      setSelectedId((current) => current || accountData[0]?.id || "");
      setStatus("");
    } catch (error) {
      setStatus(error.message);
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function runAction(action, successMessage) {
    setBusy(true);
    try {
      await action();
      await loadData();
      setStatus(successMessage);
    } catch (error) {
      setStatus(error.message);
    } finally {
      setBusy(false);
    }
  }

  function handleCreateAccount(event) {
    event.preventDefault();
    runAction(
      () =>
        bankApi.createAccount({
          ...accountForm,
          initialDeposit: toAmount(accountForm.initialDeposit),
        }),
      "Account created successfully"
    );
    setAccountForm(defaultAccount);
  }

  function handleOperation(event) {
    event.preventDefault();
    if (!selectedAccount) return;

    const payload = { amount: toAmount(amount), description };
    const action =
      operation === "deposit"
        ? () => bankApi.deposit(selectedAccount.id, payload)
        : operation === "withdraw"
          ? () => bankApi.withdraw(selectedAccount.id, payload)
          : () =>
              bankApi.transfer({
                fromAccountId: selectedAccount.id,
                toAccountId: transferTo,
                ...payload,
              });

    runAction(action, "Operation completed");
    setAmount("");
    setTransferTo("");
    setDescription("");
  }

  function handleDelete(id) {
    runAction(() => bankApi.deleteAccount(id), "Account deleted");
    if (selectedId === id) {
      setSelectedId("");
    }
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark"><Building2 size={24} /></span>
          <div>
            <h1>Bank Management</h1>
            <p>Accounts, transactions, and transfers</p>
          </div>
        </div>
        <button className="icon-button" type="button" onClick={loadData} disabled={busy} title="Refresh data">
          <RefreshCcw size={20} />
        </button>
      </header>

      <section className="metrics">
        <div>
          <span>Total Balance</span>
          <strong>{money.format(totalBalance)}</strong>
        </div>
        <div>
          <span>Accounts</span>
          <strong>{accounts.length}</strong>
        </div>
        <div>
          <span>Active</span>
          <strong>{activeAccounts}</strong>
        </div>
      </section>

      {status && <div className="status">{status}</div>}

      <section className="workspace">
        <AccountForm form={accountForm} setForm={setAccountForm} onSubmit={handleCreateAccount} busy={busy} />

        <section className="panel accounts-panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Customers</p>
              <h2>Accounts</h2>
            </div>
          </div>
          <AccountList accounts={accounts} selectedId={selectedId} onSelect={setSelectedId} onDelete={handleDelete} />
        </section>

        <OperationsPanel
          accounts={accounts}
          selectedAccount={selectedAccount}
          operation={operation}
          setOperation={setOperation}
          amount={amount}
          setAmount={setAmount}
          transferTo={transferTo}
          setTransferTo={setTransferTo}
          description={description}
          setDescription={setDescription}
          onSubmit={handleOperation}
          busy={busy}
        />
      </section>

      <Transactions transactions={transactions} />
    </main>
  );
}
