import mongoose from "mongoose";

const vetConsultSchema = new mongoose.Schema({
    name: { type: String, required: true },
    address: { type: String, required: true },
    breed: { type: String, required: true },
    healthIssue: { type: String, required: true },
    contactNumber: { type: String, required: true },
    preferredDay: { type: String, enum: ["Friday", "Saturday"], required: true },
    date: { type: Date, default: Date.now }
});

const vetConsultModel = mongoose.models.vetconsult || mongoose.model("vetconsult", vetConsultSchema);

export default vetConsultModel;
