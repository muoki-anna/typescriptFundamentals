// 2. Implement the Car class that implements Vehicle interface
var Car = /** @class */ (function () {
    // Constructor to initialize properties
    function Car(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    // Implement the start method
    Car.prototype.start = function () {
        console.log("Car engine started");
    };
    // Additional method to display car info
    Car.prototype.displayInfo = function () {
        console.log("".concat(this.year, " ").concat(this.make, " ").concat(this.model));
    };
    return Car;
}());
// 3. Create an instance of the Car class
var myCar = new Car("Toyota", "Camry", 2023);
// 4. Call the start method
console.log("=== Vehicle Information ===");
myCar.displayInfo();
console.log("\n=== Starting the car ===");
myCar.start();
// Additional examples
var anotherCar = new Car("Honda", "Civic", 2022);
console.log("\n=== Another Vehicle ===");
anotherCar.displayInfo();
anotherCar.start();
