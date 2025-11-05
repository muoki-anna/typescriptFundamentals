// 1. Define the Vehicle interface
interface Vehicle {
  make: string;
  model: string;
  year: number;
  start(): void;
}

// 2. Implement the Car class that implements Vehicle interface
class Car implements Vehicle {
  make: string;
  model: string;
  year: number;

  // Constructor to initialize properties
  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  // Implement the start method
  start(): void {
    console.log("Car engine started");
  }

  // Additional method to display car info
  displayInfo(): void {
    console.log(`${this.year} ${this.make} ${this.model}`);
  }
}

// 3. Create an instance of the Car class
const myCar = new Car("Toyota", "Camry", 2023);

// 4. Call the start method
console.log("=== Vehicle Information ===");
myCar.displayInfo();
console.log("\n=== Starting the car ===");
myCar.start();

// Additional examples
const anotherCar = new Car("Honda", "Civic", 2022);
console.log("\n=== Another Vehicle ===");
anotherCar.displayInfo();
anotherCar.start();