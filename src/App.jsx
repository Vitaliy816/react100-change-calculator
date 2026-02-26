import "./App.css";
import { useMemo, useState } from "react";

import usd20 from "./assets/usd/twenties.png";
import usd10 from "./assets/usd/tens.png";
import usd5 from "./assets/usd/fives.png";
import usd1 from "./assets/usd/ones.png";
import usdQ from "./assets/usd/quarters.png";
import usdD from "./assets/usd/dimes.png";
import usdN from "./assets/usd/nickels.png";
import usdP from "./assets/usd/pennies.png";

import mxn20 from "./assets/mxn/twenties.png";
import mxn10 from "./assets/mxn/tens.png";
import mxn5 from "./assets/mxn/fives.png";
import mxn1 from "./assets/mxn/ones.png";
import mxnQ from "./assets/mxn/quarters.png";
import mxnD from "./assets/mxn/dimes.png";
import mxnN from "./assets/mxn/nickels.png";
import mxnP from "./assets/mxn/pennies.png";

const CURRENCIES = {
  USD: {
    code: "USD",
    symbol: "$",
    denominations: [
      {
        key: "twenties",
        label: "Twenties",
        value: 2000,
        img: usd20,
      },
      {
        key: "tens",
        label: "Tens",
        value: 1000,
        img: usd10,
      },
      {
        key: "fives",
        label: "Fives",
        value: 500,
        img: usd5,
      },
      {
        key: "ones",
        label: "Ones",
        value: 100,
        img: usd1,
      },
      {
        key: "quarters",
        label: "Quarters",
        value: 25,
        img: usdQ,
      },
      {
        key: "dimes",
        label: "Dimes",
        value: 10,
        img: usdD,
      },
      {
        key: "nickels",
        label: "Nickels",
        value: 5,
        img: usdN,
      },
      {
        key: "pennies",
        label: "Pennies",
        value: 1,
        img: usdP,
      },
    ],
    keys: [
      "twenties",
      "tens",
      "fives",
      "ones",
      "quarters",
      "dimes",
      "nickels",
      "pennies",
    ],
  },

  MXN: {
    code: "MXN",
    symbol: "$",
    denominations: [
      {
        key: "twenties",
        label: "20 Pesos",
        value: 2000,
        img: mxn20,
      },
      {
        key: "tens",
        label: "10 Pesos",
        value: 1000,
        img: mxn10,
      },
      {
        key: "fives",
        label: "5 Pesos",
        value: 500,
        img: mxn5,
      },
      {
        key: "ones",
        label: "1 Peso",
        value: 100,
        img: mxn1,
      },
      {
        key: "quarters",
        label: "50 Centavos",
        value: 50,
        img: mxnQ,
      },
      {
        key: "dimes",
        label: "20 Centavos",
        value: 20,
        img: mxnD,
      },
      {
        key: "nickels",
        label: "10 Centavos",
        value: 10,
        img: mxnN,
      },
      {
        key: "pennies",
        label: "5 Centavos",
        value: 5,
        img: mxnP,
      },
    ],
    keys: [
      "twenties",
      "tens",
      "fives",
      "ones",
      "quarters",
      "dimes",
      "nickels",
      "pennies",
    ],
  },
};

function parseMoneyToCents(value) {
  const str = String(value ?? "").trim();
  if (str === "") return { ok: true, cents: 0 };
  if (!/^\d+(\.\d{1,2})?$/.test(str)) return { ok: false, cents: 0 };

  const num = Number(str);
  if (!Number.isFinite(num) || num < 0) return { ok: false, cents: 0 };

  return { ok: true, cents: Math.round(num * 100) };
}

function makeEmptyCounts(keys) {
  return keys.reduce((acc, k) => {
    acc[k] = 0;
    return acc;
  }, {});
}

function calculateCounts(changeCents, currency) {
  let remaining = changeCents;
  const counts = makeEmptyCounts(currency.keys);

  for (const denom of currency.denominations) {
    const count = Math.floor(remaining / denom.value);
    counts[denom.key] = count;
    remaining = remaining % denom.value;
  }
  return counts;
}

/* -------------------- Components -------------------- */

function PageHeader() {
  return (
    <>
      <h1 className="cc-title">Change Calculator</h1>
      <hr className="cc-divider" />
    </>
  );
}

function AmountDueField({ value, onChange }) {
  return (
    <div className="form-group">
      <label htmlFor="amountDue">How much is due?</label>
      <input
        id="amountDue"
        className="form-control cc-input"
        placeholder="i.e. 12.50"
        inputMode="decimal"
        value={value}
        data-testid="amountDue"
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

function AmountReceivedField({ value, onChange }) {
  return (
    <div className="form-group">
      <label htmlFor="amountReceived">How much was received?</label>
      <input
        id="amountReceived"
        className="form-control cc-input"
        placeholder="i.e. 20.00"
        inputMode="decimal"
        value={value}
        data-testid="amountReceived"
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

function CurrencySelect({ value, onChange }) {
  return (
    <div className="form-group">
      <label htmlFor="currency">Currency (Bonus)</label>
      <select
        id="currency"
        className="form-control cc-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="USD">USD</option>
        <option value="MXN">MXN</option>
      </select>
    </div>
  );
}

function CalculateButton({ onClick }) {
  return (
    <button
      type="button"
      className="btn btn-success cc-btn"
      data-testid="calculate"
      onClick={onClick}
    >
      Calculate
    </button>
  );
}

function InputPanel({
  amountDue,
  amountReceived,
  currencyCode,
  onAmountDueChange,
  onAmountReceivedChange,
  onCurrencyChange,
  onCalculate,
}) {
  return (
    <div className="cc-card">
      <AmountDueField value={amountDue} onChange={onAmountDueChange} />
      <AmountReceivedField
        value={amountReceived}
        onChange={onAmountReceivedChange}
      />
      <CurrencySelect value={currencyCode} onChange={onCurrencyChange} />
      <CalculateButton onClick={onCalculate} />
    </div>
  );
}

function OutcomeAlert({ alertType, alertText }) {
  if (!alertType) {
    return (
      <div
        className="alert alert-info"
        role="alert"
        style={{ marginBottom: 18 }}
      >
        Enter values on the left and click Calculate.
      </div>
    );
  }

  return (
    <div
      className={`alert alert-${alertType}`}
      role="alert"
      style={{ marginBottom: 18 }}
    >
      {alertText}
    </div>
  );
}

function DenomWell({ label, img, testId, value }) {
  return (
    <div className="well cc-well">
      <h4 style={{ marginTop: 0 }}>{label}</h4>
      {img ? <img className="cc-denom-img" src={img} alt={label} /> : null}
      <p className="cc-denom-value" data-testid={testId}>
        {value}
      </p>
    </div>
  );
}

function DenominationsGrid({ denominations, counts }) {
  return (
    <div className="row">
      {denominations.map((d) => (
        <div
          key={d.key}
          className="col-xs-6 col-sm-3"
          style={{ marginBottom: 12 }}
        >
          <DenomWell
            label={d.label}
            img={d.img}
            testId={d.key}
            value={counts[d.key]}
          />
        </div>
      ))}
    </div>
  );
}

function ResultsPanel({ alertType, alertText, denominations, counts }) {
  return (
    <div className="cc-card">
      <OutcomeAlert alertType={alertType} alertText={alertText} />
      <DenominationsGrid denominations={denominations} counts={counts} />
    </div>
  );
}

/* -------------------- App -------------------- */

export default function App() {
  const [amountDue, setAmountDue] = useState("");
  const [amountReceived, setAmountReceived] = useState("");

  const [currencyCode, setCurrencyCode] = useState("USD");
  const currency = useMemo(() => CURRENCIES[currencyCode], [currencyCode]);

  const [alertType, setAlertType] = useState(null);
  const [alertText, setAlertText] = useState("");

  const [counts, setCounts] = useState(() =>
    makeEmptyCounts(CURRENCIES.USD.keys),
  );

  function onCalculate() {
    const dueParsed = parseMoneyToCents(amountDue);
    const receivedParsed = parseMoneyToCents(amountReceived);

    if (!dueParsed.ok || !receivedParsed.ok) {
      setAlertType("danger");
      setAlertText(
        "Please enter numbers in a valid currency format (i.e. 12, 12.5, 12.34).",
      );
      setCounts(makeEmptyCounts(CURRENCIES.USD.keys));
      return;
    }

    const changeCents = receivedParsed.cents - dueParsed.cents;

    if (changeCents < 0) {
      const owed = Math.abs(changeCents) / 100;
      setAlertType("danger");
      setAlertText(
        `Additional money owed is ${currency.symbol}${owed.toFixed(2)}`,
      );
      setCounts(makeEmptyCounts(CURRENCIES.USD.keys));
      return;
    }

    const change = changeCents / 100;
    setAlertType("success");
    setAlertText(
      `The total change due is ${currency.symbol}${change.toFixed(2)}`,
    );
    setCounts(calculateCounts(changeCents, currency));
  }

  return (
    <div className="cc-container">
      <PageHeader />

      <div className="row">
        <div className="col-sm-4">
          <InputPanel
            amountDue={amountDue}
            amountReceived={amountReceived}
            currencyCode={currencyCode}
            onAmountDueChange={setAmountDue}
            onAmountReceivedChange={setAmountReceived}
            onCurrencyChange={setCurrencyCode}
            onCalculate={onCalculate}
          />
        </div>

        <div className="col-sm-8">
          <ResultsPanel
            alertType={alertType}
            alertText={alertText}
            denominations={currency.denominations}
            counts={counts}
          />
        </div>
      </div>
    </div>
  );
}
