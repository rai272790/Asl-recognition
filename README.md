# ASL Number Recognition

A real-time American Sign Language (ASL) number recognition system that uses your webcam to detect and identify hand gestures for numbers 0-9.

## Features

✨ **Real-time Hand Detection** - Uses MediaPipe Hands for accurate hand tracking  
🎯 **ASL Number Recognition** - Recognizes numbers 0-9 in ASL  
📊 **Confidence Scoring** - Shows prediction confidence in real-time  
🎨 **Premium UI** - Modern, beautiful interface with animations  
📱 **Responsive Design** - Works on desktop and mobile devices  

## How to Use

1. **Open the Application**
   - Open `index.html` in a modern web browser (Chrome, Edge, or Firefox recommended)
   - Or simply double-click the `index.html` file

2. **Allow Camera Access**
   - Click "Allow" when your browser asks for camera permissions
   - Make sure your webcam is connected and working

3. **Show ASL Numbers**
   - Position your hand clearly in front of the camera
   - Form ASL number gestures (see guide below)
   - Watch the prediction appear in real-time!

## ASL Numbers Guide

- **0** - Closed fist or make an "O" shape with thumb and index finger
- **1** - Index finger pointing up, other fingers closed
- **2** - Index and middle fingers extended (peace sign)
- **3** - Thumb, index, and middle fingers extended
- **4** - Four fingers extended (index through pinky), thumb tucked
- **5** - All five fingers spread open
- **6** - Thumb and pinky extended (hang loose gesture)
- **7** - Thumb, ring, and pinky fingers extended
- **8** - Thumb, middle, ring, and pinky fingers extended
- **9** - Thumb and index finger form a circle, other fingers up

## Technical Details

### Technologies Used
- **HTML5** - Structure and video capture
- **CSS3** - Modern styling with animations
- **JavaScript** - Core application logic
- **MediaPipe Hands** - Hand landmark detection
- **Google Fonts** - Inter font family

### Files
- `index.html` - Main application page
- `styles.css` - All styling and animations
- `app.js` - Hand detection and gesture recognition logic

### Browser Requirements
- Modern browser with WebRTC support (Chrome 90+, Edge 90+, Firefox 88+)
- Camera/webcam access
- JavaScript enabled

## How It Works

1. **Camera Capture**: The app accesses your webcam using the WebRTC API
2. **Hand Detection**: MediaPipe Hands identifies 21 landmarks on your hand
3. **Gesture Recognition**: Custom algorithm analyzes finger positions to identify ASL numbers
4. **Display Results**: Shows the predicted number with confidence score

## Tips for Best Results

- ✅ Good lighting helps with detection accuracy
- ✅ Keep your hand at a comfortable distance from the camera
- ✅ Make clear, distinct gestures
- ✅ Position your hand with palm facing the camera
- ⚠️ Avoid cluttered backgrounds
- ⚠️ Keep your hand steady for better recognition

## Troubleshooting

**Camera not working?**
- Check browser permissions (click the camera icon in the address bar)
- Make sure no other application is using the camera
- Try refreshing the page

**Hand not being detected?**
- Ensure good lighting conditions
- Move closer or further from the camera
- Make sure your entire hand is visible

**Predictions seem wrong?**
- Review the ASL numbers guide
- Make gestures more clearly and distinctly
- Keep your hand steady

## License

This project is open source and free to use for educational and personal purposes.

---

Made with ❤️ using MediaPipe and modern web technologies
