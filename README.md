# Change Calculator – Component Tree + State/Props Flow

## Component tree

App (state owner)
├─ PageHeader
├─ InputPanel
│..├─ AmountDueField
│..├─ AmountReceivedField
│..├─ CurrencySelect
│..└─ CalculateButton
└─ ResultsPanel
...├─ OutcomeAlert
...└─ DenominationsGrid
......└─ DenomWell (reused 8 times)

## State (lives in App)

- amountDue: string
- amountReceived: string
- currencyCode: "USD" | "MXN"
- alertType: "success" | "danger" | null
- alertText: string
- counts: { twenties, tens, fives, ones, quarters, dimes, nickels, pennies }

## Props each child needs

### InputPanel props

- amountDue, amountReceived, currencyCode
- onAmountDueChange, onAmountReceivedChange
- onCurrencyChange
- onCalculate

### ResultsPanel props

- alertType, alertText
- denominations
- counts

### DenomWell props

- label, img, testId, value

## Event flow

- User types in AmountDueField / AmountReceivedField -> updates App state
- User clicks CalculateButton -> calls App.onCalculate()
- App updates alertText/alertType + counts -> ResultsPanel re-renders
