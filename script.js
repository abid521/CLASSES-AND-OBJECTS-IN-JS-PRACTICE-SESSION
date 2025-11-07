// class TataCar {
//   constructor(brand, mileage) {
//     console.log("Creating New Object");
//     this.brand = brand;
//     this.mileage = mileage;
//   }
//   rating() {
//     console.log("5 stars");
//   }
//   speed() {
//     console.log("100kmph");
//   }
//   type() {
//     console.log("SUV");
//   }
// }

// let nexon = new TataCar("TATA", "18 km");
// console.log(nexon);

class suzuki {
  constructor(name) {
    console.log("Enter Parent Constructor");
    this.name = name;
  }
  manufacturer() {
    console.log("suzuki");
  }
  buildQuality() {
    console.log("good");
  }
  mileage() {
    console.log("18 kmpl");
  }
}

class Toyota extends suzuki {
  constructor(name) {
    console.log("Enter Child Constructor");
    super(name);
    // this.buildQuality();
    // super.buildQuality();
    console.log("Exit Child Constructor");
  }
  manufacturer() {
    console.log("toyota");
  }
}
// let suzukiBaleno = new suzuki("Suzuki");
let ToyotaBaleno = new Toyota("Toyota");
