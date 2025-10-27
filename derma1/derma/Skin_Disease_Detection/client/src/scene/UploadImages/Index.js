import React, { useState, useRef } from 'react';
import axios from 'axios';
import './Index.css';

export default function Index() {
  const [detectedData, setDetectedData] = useState(null);
  const [allMedicines, setAllMedicines] = useState([]);
  const [alldoctors, setDoctors] = useState([]);
  const [imagePreview, setImagePreview] = useState(null);
  const [cameraActive, setCameraActive] = useState(false);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  // Upload Image and Detect
  const handleSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData();
    const fileInput = document.getElementById('image');

    if (fileInput.files.length > 0) {
      formData.append('file', fileInput.files[0]);

      try {
        const response = await axios.post('http://192.168.23.116:5000/detect', formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });

        setDetectedData(response.data);
        setImagePreview(URL.createObjectURL(fileInput.files[0]));

        const res_medicine = await axios.get(
          `http://192.168.23.116:2463/medicines?disease=${response.data.disease}`
        );
        setAllMedicines(res_medicine.data);

        const res_doctors = await axios.get('http://192.168.23.116:2463/doctors');
        setDoctors(res_doctors.data);
      } catch (error) {
        console.error('Error uploading file:', error);
      }
    } else {
      alert('Please upload an image first!');
    }
  };

  // Open Camera for Scan
  const handleScanStart = async () => {
    setCameraActive(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      videoRef.current.srcObject = stream;
    } catch (error) {
      alert('Camera access denied or unavailable!');
      console.error(error);
    }
  };

  // Capture from Camera
  const handleScanCapture = async () => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    context.drawImage(videoRef.current, 0, 0, 224, 224);

    const imageBlob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg'));
    const formData = new FormData();
    formData.append('file', imageBlob, 'scan.jpg');

    try {
      const response = await axios.post('http://192.168.23.116:5000/detect', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setDetectedData(response.data);
      setImagePreview(URL.createObjectURL(imageBlob));

      const res_medicine = await axios.get(
        `http://192.168.23.116:2463/medicines?disease=${response.data.disease}`
      );
      setAllMedicines(res_medicine.data);

      const res_doctors = await axios.get('http://192.168.23.116:2463/doctors');
      setDoctors(res_doctors.data);

      // stop the camera
      const stream = videoRef.current.srcObject;
      stream.getTracks().forEach((track) => track.stop());
      setCameraActive(false);
    } catch (error) {
      console.error('Error scanning image:', error);
    }
  };

  // Delete Image and Reset State
  const handleDelete = () => {
    setDetectedData(null);
    setAllMedicines([]);
    setDoctors([]);
    setImagePreview(null);
    setCameraActive(false);
    const fileInput = document.getElementById('image');
    if (fileInput) fileInput.value = '';
  };

  return (
    <div className="disease-container">
      <h1>Upload or Scan your skin image</h1>

      {/* Upload Form */}
      <div className="image-upload-container">
        <form onSubmit={handleSubmit} className="image-upload-form">
          <input type="file" name="image" id="image" accept="image/*" />
          <button type="submit">Submit</button>
        </form>

        {/* Scan Option */}
        <button onClick={handleScanStart} className="scan-btn">📸 Scan using Camera</button>

        {/* Camera View */}
        {cameraActive && (
          <div className="camera-container">
            <video ref={videoRef} autoPlay width="300" height="300"></video>
            <br />
            <button onClick={handleScanCapture}>Capture</button>
            <button onClick={handleDelete}>Cancel</button>
            <canvas ref={canvasRef} width="224" height="224" hidden></canvas>
          </div>
        )}

        {/* Preview & Delete */}
        {imagePreview && (
          <div className="image-preview">
            <h3>Selected / Scanned Image:</h3>
            <img src={imagePreview} alt="preview" width="300" height="300" />
            <br />
            <button className="delete-btn" onClick={handleDelete}>🗑️ Delete Image</button>
          </div>
        )}

        {/* Detected Data */}
        {detectedData && (
          <div className="detected-data">
            <h2>Detected Data</h2>
            <p><strong>Disease:</strong> {detectedData.disease}</p>
            <p><strong>Accuracy:</strong> {detectedData.accuracy}%</p>
            <p><strong>Recommended Medicine:</strong> {detectedData.medicine}</p>
          </div>
        )}
      </div>

      {/* Suggested Lists */}
      {allMedicines.length > 0 && (
        <div className="suggested-headings">
          <h1>Suggested Medicines</h1>
          <h1>Suggested Doctors</h1>
        </div>
      )}
    </div>
  );
}
