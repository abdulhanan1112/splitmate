# SplitMate – Group Expense Sharing App

**SplitMate** is a mobile application designed to make sharing expenses among friends, university students, and flatmates simple and transparent. Users can create groups, record shared expenses, track individual balances, and manage settlements without manually calculating who owes whom.

The application is developed as a BS Software Engineering semester project at Punjab University College of Information Technology (PUCIT).

## Features

### Core Features

- **User Authentication:** Register and log in using email and password.
- **Group Management:** Create expense-sharing groups and manage group members.
- **Multiple Payers:** Record expenses paid by one or more group members.
- **Equal Expense Splitting:** Automatically divide expenses among selected participants.
- **Expense History:** View, edit, and delete recorded expenses.
- **Balance Tracking:** Calculate how much each member owes or is owed.
- **Settlement Management:** Record repayments between group members.
- **Debt Simplification:** Generate suggested payments to help settle outstanding balances.

### Additional Features

- New activity indicators for groups.
- WhatsApp payment reminders through pre-filled links.
- Edit personal display name.
- Rename existing groups.

## Technology Stack

| Technology | Purpose |
|---|---|
| React Native | Mobile application development |
| Expo | Development and application tooling |
| TypeScript | Type-safe application development |
| Supabase | Backend services and authentication |
| PostgreSQL | Relational database |
| Git & GitHub | Version control and collaboration |

## Application Screens

1. Login / Register
2. My Groups
3. Group (History, Balances, Members)
4. Add / Edit Expense
5. Expense Details
6. Settle Up

## How It Works

1. A user registers and logs into SplitMate.
2. The user creates a group and adds friends who have already registered.
3. Group members record shared expenses.
4. SplitMate calculates each participant's share.
5. The application tracks individual balances.
6. Members can record settlements when debts are repaid.

## Expense Calculation

SplitMate stores monetary values as whole paisa to avoid floating-point rounding errors.

For example, splitting Rs. 500 equally among three participants:

- Participant 1: Rs. 166.67
- Participant 2: Rs. 166.67
- Participant 3: Rs. 166.66

**Total: Rs. 500.00**

## Project Scope

- No real money transfers or payment gateway integration.
- No bank or card details are stored.
- All expenses and settlements are entered manually.
- No offline mode; an internet connection is required.
- No push notifications or background location tracking.
- WhatsApp reminders open WhatsApp; the application does not send messages itself.

## Getting Started

### Prerequisites

- Node.js and npm
- Expo development environment
- Supabase account
- Expo Go on an Android device (or a suitable development environment)

### Installation

Clone the repository:

```bash
git clone https://github.com/abdulhanan1112/splitmate.git
```

Navigate to the project directory:

```bash
cd splitmate
```

Install dependencies:

```bash
npm install
```

### Environment Configuration

Create a `.env` file in the project root:

```env
EXPO_PUBLIC_SUPABASE_URL=your_supabase_project_url
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

Configure your Supabase project and database before running the application.

Never expose your Supabase secret or service-role key in the mobile application.

### Run the Application

```bash
npx expo start
```

Scan the QR code using Expo Go to run the application on your Android device.

## Database

SplitMate uses Supabase PostgreSQL as its hosted database.

The database will manage:

- User profiles
- Expense-sharing groups
- Group memberships
- Expenses
- Expense payers
- Expense participants
- Settlements

Row Level Security (RLS) policies will ensure users can access only the data they are authorized to access.

## Future Development

The project will be developed incrementally through semester deliverables, with priority given to authentication, database integration, expense management, balance calculations, and settlement functionality.

## Developer

**Muhammad Hanan**

- Roll Number: BSEF24M003
- Degree: BS Software Engineering
- Institution: Punjab University College of Information Technology (PUCIT)

## License

This project is developed for academic purposes as part of the BS Software Engineering semester project.