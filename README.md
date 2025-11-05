# Vehicle TypeScript Project 🚗

A TypeScript project demonstrating Object-Oriented Programming (OOP) concepts including interfaces, classes, and implementation.

## 📋 Project Overview

This project implements a simple vehicle management system using TypeScript. It demonstrates:
- Interface definition
- Class implementation
- Constructor usage
- Method implementation
- Type safety with TypeScript

## 🎯 Learning Objectives

- Define TypeScript interfaces
- Implement classes that adhere to interfaces
- Use constructors to initialize object properties
- Create and use class methods
- Compile TypeScript to JavaScript
- Run compiled JavaScript code

## 🛠️ Technologies Used

- **TypeScript** - Typed superset of JavaScript
- **Node.js** - JavaScript runtime environment
- **ts-node** - TypeScript execution engine

## 📁 Project Structure

```
vehicle-typescript/
├── vehicle.ts          # Main TypeScript file
├── vehicle.js          # Compiled JavaScript (auto-generated)
├── package.json        # Project dependencies and scripts
├── tsconfig.json       # TypeScript configuration (optional)
└── README.md          # Project documentation
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/muoki-anna/typescriptFundamentals.git
cd vehicle-typescript
```

2. Install dependencies:
```bash
npm install
```

## 💻 Running the Project

### Method 1: Using ts-node (Recommended)
```bash
npm run dev
```

### Method 2: Compile then Run
```bash
# Compile TypeScript to JavaScript
npm run build

# Run the compiled JavaScript
npm start
```

### Method 3: Using npx
```bash
npx ts-node vehicle.ts
```

## 📝 Code Structure

### Vehicle Interface
```typescript
interface Vehicle {
  make: string;
  model: string;
  year: number;
  start(): void;
}
```

Defines the contract that all vehicle classes must follow.

### Car Class
```typescript
class Car implements Vehicle {
  make: string;
  model: string;
  year: number;

  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  start(): void {
    console.log("Car engine started");
  }
}
```

Implements the Vehicle interface with specific car functionality.

## 📊 Expected Output

```
=== Vehicle Information ===
2023 Toyota Camry

=== Starting the car ===
Car engine started

=== Another Vehicle ===
2022 Honda Civic
Car engine started
```

## 🎓 Key Concepts Demonstrated

### 1. Interface
An interface defines a contract that classes must follow. It specifies what properties and methods a class should have.

### 2. Class Implementation
The `Car` class implements the `Vehicle` interface, ensuring it has all required properties and methods.

### 3. Constructor
The constructor method initializes object properties when a new instance is created.

### 4. Method Implementation
The `start()` method is implemented to provide specific functionality for cars.

### 5. Type Safety
TypeScript ensures type correctness at compile-time, catching errors before runtime.

## 🔧 Available Scripts

```bash
npm run dev       # Run TypeScript directly with ts-node
npm run build     # Compile TypeScript to JavaScript
npm start         # Run compiled JavaScript
```

## 📦 Dependencies

### Development Dependencies
- `typescript` - TypeScript compiler
- `ts-node` - TypeScript execution engine
- `@types/node` - Node.js type definitions

## 🚀 Extension Ideas

### Add More Vehicle Types
```typescript
class Motorcycle implements Vehicle {
  // Implementation
}

class Truck implements Vehicle {
  // Implementation
}
```

### Add More Methods
```typescript
interface Vehicle {
  make: string;
  model: string;
  year: number;
  start(): void;
  stop(): void;
  accelerate(speed: number): void;
}
```

### Add Properties
```typescript
class Car implements Vehicle {
  make: string;
  model: string;
  year: number;
  color: string;
  mileage: number;
  
  // Methods...
}
```

## 🐛 Troubleshooting

### "tsc is not recognized"
```bash
# Install TypeScript globally
npm install -g typescript

# Or use npx
npx tsc vehicle.ts
```

### "Cannot find module 'typescript'"
```bash
# Install dependencies
npm install
```

### Git Lock File Error
```bash
# Remove lock file
rm -f .git/index.lock
```

## 📚 Learning Resources

- [TypeScript Official Documentation](https://www.typescriptlang.org/docs/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [TypeScript Deep Dive](https://basarat.gitbook.io/typescript/)

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-feature`)
3. Commit your changes (`git commit -m 'Add new feature'`)
4. Push to the branch (`git push origin feature/new-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Anna Muoki**
- GitHub: [@muoki-anna](https://github.com/muoki-anna)

## 🙏 Acknowledgments

- TypeScript Team for the amazing language
- Node.js community for the runtime environment

## 📞 Support

For questions or issues, please open an issue in the [GitHub repository](https://github.com/muoki-anna/typescriptFundamentals/issues).

---

Made with ❤️ and TypeScript
