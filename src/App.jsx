import TransactionForm from "./TransactionForm";
import TransactionList from "./TransactionList";
import Balances from "./Balances";
const App = () => {
  return (
    <div className="min-h-screen bg-slate-900 py-10 px-4">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Page Title */}
        <h1 className="text-3xl font-bold text-emerald-400 text-center">
          LedgerFlow
        </h1>
        <Balances />
        {/* Main Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <TransactionForm />
          <TransactionList />
        </div>
      </div>
    </div>
  );
};

export default App;
