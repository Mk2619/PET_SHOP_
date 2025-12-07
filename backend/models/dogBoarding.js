import mongoose from 'mongoose';

const dogBoardingSchema = new mongoose.Schema({
  name: { type: String, required: true },          // Owner's name
  petName: { type: String, required: true },       // Pet's name
  petType: { 
    type: String, 
    enum: ['Dog', 'Cat', 'Cat & Dog'], 
    required: true 
  },
  address: { type: String, required: true },
  mobile: { type: String, required: true },
  email: { type: String, required: true },
  breedCategory: { 
    type: String, 
    enum: ['Small Breed', 'Medium Breed', 'Large Breed', 'Giant'], 
    required: true 
  },
  dateFrom: { type: Date, required: true },
  dateTo: { type: Date, required: true },
  age: { type: Number, required: true },
  vaccinated: { type: String, enum: ['Yes', 'No'], required: true },
  room: { type: String, enum: ['AC', 'NON-AC'], required: true },
  boardingMode: { 
    type: String, 
    enum: ['Pickup', 'Drop', 'Pickup and Drop', 'None'], 
    required: true 
  },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('DogBoarding', dogBoardingSchema);
