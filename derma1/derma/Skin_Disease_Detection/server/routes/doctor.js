const express = require('express');
const router = express.Router();
const { protect } = require('../middleWare/user'); 
const doctorController = require('../controllers/doctor');
const Appointment = require('../models/appoitment'); // ✅ import Appointment model

// ✅ Fixed 4 time slots
const TIME_SLOTS = [
  "09:00 AM - 11:00 AM",
  "11:00 AM - 01:00 PM",
  "02:00 PM - 04:00 PM",
  "04:00 PM - 06:00 PM",
];

// ✅ Create Appointment with slot restriction
doctorController.createAppointment = async (req, res) => {
  try {
    const { name, email, phone, date, time } = req.body;
    const doctorId = req.headers.doctorid;
    const userId = req.user ? req.user._id : null;

    // Check if selected time is a valid slot
    if (!TIME_SLOTS.includes(time)) {
      return res.status(400).json({ message: 'Invalid time slot selected.' });
    }

    // Check if slot already booked for that doctor and date
    const existingAppointment = await Appointment.findOne({ doctorId, date, time });

    if (existingAppointment) {
      return res.status(400).json({ message: 'This slot is already booked. Please choose another one.' });
    }

    // Create new appointment
    const newAppointment = new Appointment({
      name,
      email,
      phone,
      date,
      time,
      userId,
      doctorId,
    });

    await newAppointment.save();

    res.status(200).json({ message: 'Appointment booked successfully!' });
  } catch (error) {
    console.error('Error while booking appointment:', error);
    res.status(500).json({ message: 'Server error while booking appointment.' });
  }
};

// ✅ Doctor routes
router.get('/Details', protect, doctorController.getDoctorDetails);
router.get('/', doctorController.getDoctors);
router.get('/appoitmentHistory', protect, doctorController.getDoctorAppointments);
router.post('/Bookappoitment', protect, doctorController.createAppointment); // slot check applied here
router.get('/history', protect, doctorController.fetchAppoitmentHistory);
router.get('/:id', doctorController.getDoctorById);
router.post('/removeAppointment', doctorController.removeAppoitment);

module.exports = router;
