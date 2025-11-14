/**
 * Defines the Vehicle interface, outlining the core properties and
 * the required 'start' method for any vehicle.
 */
interface Vehicle {
    make: string;
    model: string;
    year: number;
    // Method signature requiring a 'start' method that returns nothing (void)
    start(): void;
}

/**
 * Implements the Vehicle interface, representing a Car.
 * The class must adhere to the structure defined by the interface.
 */
class Car implements Vehicle {
    // The 'public' keyword in the constructor automatically creates and initializes
    // the corresponding properties on the class instance.
    constructor(
        public make: string,
        public model: string,
        public year: number
    ) {}

    /**
     * Implements the start method required by the Vehicle interface.
     * Logs a message specific to the Car class.
     */
    start(): void {
        console.log("Car engine started");
    }
}

//Demonstration

// 1. Create an instance of the Car class
const myCar = new Car("Tesla", "Model 3", 2025);

// 2. Log the vehicle details
console.log(`--- Vehicle Details ---`);
console.log(`Make: ${myCar.make}`);
console.log(`Model: ${myCar.model}`);
console.log(`Year: ${myCar.year}`);
console.log(`-----------------------`);

// 3. Call the start method to verify the implementation
console.log("Calling the start method...");
myCar.start();
