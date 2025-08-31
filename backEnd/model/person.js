// backEnd/model/person.js
import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

const personSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number },
  work: { type: String, enum: ['Chef', 'waiter', 'manager'], required: true },
  mobile: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  address: { type: String },
  salary: { type: Number },
  username: { type: String, required: true },
  password: { type: String, required: true },
});

personSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (err) {
    next(err);
  }
});

personSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

const Person = mongoose.model('Person', personSchema, 'staff');
export default Person;
