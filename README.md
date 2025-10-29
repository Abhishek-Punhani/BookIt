# BookIt: Experiences & Slots

A fullstack web application for booking travel experiences and activities. Built with Next.js, Express, and MongoDB.

## Features

- **Experience Discovery**: Browse and search through various travel experiences
- **Slot Booking**: Real-time availability checking and booking
- **Promo Codes**: Support for discount codes and promotions
- **Responsive Design**: Mobile-friendly interface with clean UI
- **Real-time Validation**: Prevent double bookings and validate inputs

## Tech Stack

### Frontend

- **Framework**: Next.js 16 with TypeScript
- **Styling**: TailwindCSS
- **State Management**: React hooks
- **API Client**: Fetch API

### Backend

- **Framework**: Node.js with Express
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (planned)
- **Validation**: Zod schemas

### DevOps

- **Monorepo**: Turborepo
- **Package Manager**: pnpm
- **Containerization**: Docker (planned)

## Project Structure

```
travel-mate/
├── apps/
│   ├── web/                 # Next.js frontend
│   └── calc_server/        # Express backend
├── packages/
│   ├── eslint-config/       # Shared ESLint config
│   └── typescript-config/   # Shared TypeScript config
├── shared/                  # Shared utilities and types
└── middleware/              # Express middleware
```

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB
- pnpm

### Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd travel-mate
   ```

2. Install dependencies:

   ```bash
   pnpm install
   ```

3. Set up environment variables:

   Create `.env` in the root directory:

   ```env
   # Database
   DB_URL=mongodb://localhost:27017/bookit

   # JWT Secret
   JWT_SECRET=your-jwt-secret

   # Email (optional)
   SENDGRID_API_KEY=your-sendgrid-key

   # Client URL
   CLIENT_URL=http://localhost:3000
   ```

4. Start MongoDB service

5. Seed the database (optional):

   ```bash
   # Run the calc_server and call the seed endpoint
   ```

### Running the Application

#### Development

Start all services:

```bash
pnpm run dev
```

Start individual services:

```bash
# Frontend only
pnpm run dev:web

# Backend only
pnpm run dev:calc
```

The application will be available at:

- Frontend: http://localhost:3000
- Backend API: http://localhost:8000

#### Production

Build and start:

```bash
pnpm run build
pnpm start
```

## API Documentation

### Experiences

#### GET /api/experiences

Get all experiences.

**Response:**

```json
{
  "success": true,
  "data": [
    {
      "_id": "string",
      "title": "string",
      "description": "string",
      "price": 100,
      "currency": "USD",
      "duration": "2 hours",
      "location": "string",
      "images": ["string"],
      "category": "Adventure"
    }
  ]
}
```

#### GET /api/experiences/:id

Get experience details with available slots.

**Response:**

```json
{
  "success": true,
  "data": {
    "_id": "string",
    "title": "string",
    "description": "string",
    "price": 100,
    "currency": "USD",
    "duration": "2 hours",
    "location": "string",
    "images": ["string"],
    "category": "Adventure",
    "maxParticipants": 10,
    "availableSlots": [
      {
        "date": "2025-11-15",
        "time": "09:00",
        "available": 8
      }
    ]
  }
}
```

### Bookings

#### POST /api/bookings

Create a new booking.

**Request:**

```json
{
  "experienceId": "string",
  "userName": "string",
  "userEmail": "string",
  "phone": "string",
  "participants": 2,
  "selectedSlot": {
    "date": "2025-11-15",
    "time": "09:00"
  },
  "promoCode": "SAVE10"
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "bookingId": "string",
    "bookingReference": "BK1234567890AB",
    "totalPrice": 200,
    "discountAmount": 20,
    "finalPrice": 180,
    "currency": "USD"
  }
}
```

### Promo Codes

#### POST /api/promo/validate

Validate a promo code.

**Request:**

```json
{
  "code": "SAVE10",
  "totalAmount": 200
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "code": "SAVE10",
    "discountType": "percentage",
    "discountValue": 10,
    "discountAmount": 20,
    "finalAmount": 180,
    "description": "10% off on orders over $100"
  }
}
```

## Database Schema

### Experience

- title: String
- description: String
- price: Number
- currency: String
- duration: String
- location: String
- images: [String]
- category: String
- maxParticipants: Number
- availableSlots: [{
  date: Date,
  time: String,
  available: Number,
  booked: Number
  }]

### Booking

- experienceId: ObjectId (ref: Experience)
- userName: String
- userEmail: String
- phone: String
- participants: Number
- selectedSlot: {
  date: Date,
  time: String
  }
- totalPrice: Number
- currency: String
- promoCode: String
- discountAmount: Number
- finalPrice: Number
- status: String (confirmed/cancelled/pending)
- bookingReference: String (unique)

### Promo

- code: String (unique, uppercase)
- discountType: String (percentage/fixed)
- discountValue: Number
- maxDiscount: Number
- minPurchase: Number
- usageLimit: Number
- usedCount: Number
- validFrom: Date
- validUntil: Date
- isActive: Boolean
- description: String

## Deployment

### Environment Variables for Production

```env
NODE_ENV=production
DB_URL=mongodb://username:password@host:port/database
JWT_SECRET=your-production-jwt-secret
CLIENT_URL=https://yourdomain.com
SENDGRID_API_KEY=your-sendgrid-key
```

### Docker Deployment (Planned)

```bash
# Build images
docker build -t bookit-web ./apps/web
docker build -t bookit-api ./apps/calc_server

# Run containers
docker-compose up
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details
