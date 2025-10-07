import mongoose from 'mongoose';

const areaSchema = new mongoose.Schema({
  name: { type: String, required: false },
});

export const Area = mongoose.model('Area', areaSchema);