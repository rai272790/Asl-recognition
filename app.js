// ASL Number Recognition App
// Using MediaPipe Hands for hand tracking and custom gesture recognition

const videoElement = document.getElementById('webcam');
const canvasElement = document.getElementById('canvas');
const canvasCtx = canvasElement.getContext('2d');
const predictionElement = document.getElementById('prediction');
const confidenceBarElement = document.getElementById('confidenceBar');
const confidenceTextElement = document.getElementById('confidenceText');
const statusElement = document.getElementById('status');

let hands;
let camera;

// Initialize MediaPipe Hands
function initializeHands() {
    hands = new Hands({
        locateFile: (file) => {
            return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;
        }
    });

    hands.setOptions({
        maxNumHands: 1,
        modelComplexity: 1,
        minDetectionConfidence: 0.7,
        minTrackingConfidence: 0.7
    });

    hands.onResults(onResults);
}

// Initialize Camera
function initializeCamera() {
    camera = new Camera(videoElement, {
        onFrame: async () => {
            await hands.send({ image: videoElement });
        },
        width: 1280,
        height: 720
    });

    camera.start();
    updateStatus('Camera ready! Show your hand to start.');
}

// Calculate if a finger is extended
function isFingerExtended(landmarks, fingerTipIdx, fingerPipIdx) {
    // Compare y-coordinates (lower y = higher on screen)
    return landmarks[fingerTipIdx].y < landmarks[fingerPipIdx].y;
}

// Calculate if thumb is extended (different logic due to thumb orientation)
function isThumbExtended(landmarks) {
    // Thumb tip (4) should be further from wrist (0) than thumb IP (3)
    const thumbTip = landmarks[4];
    const thumbIp = landmarks[3];
    const wrist = landmarks[0];
    
    const tipDistance = Math.sqrt(
        Math.pow(thumbTip.x - wrist.x, 2) + Math.pow(thumbTip.y - wrist.y, 2)
    );
    const ipDistance = Math.sqrt(
        Math.pow(thumbIp.x - wrist.x, 2) + Math.pow(thumbIp.y - wrist.y, 2)
    );
    
    return tipDistance > ipDistance;
}

// Count extended fingers
function countExtendedFingers(landmarks) {
    const fingers = {
        thumb: isThumbExtended(landmarks),
        index: isFingerExtended(landmarks, 8, 6),
        middle: isFingerExtended(landmarks, 12, 10),
        ring: isFingerExtended(landmarks, 16, 14),
        pinky: isFingerExtended(landmarks, 20, 18)
    };
    
    return fingers;
}

// Check if fingers are forming an "O" shape (for number 0)
function isOShape(landmarks) {
    const thumbTip = landmarks[4];
    const indexTip = landmarks[8];
    
    // Calculate distance between thumb and index finger tips
    const distance = Math.sqrt(
        Math.pow(thumbTip.x - indexTip.x, 2) + 
        Math.pow(thumbTip.y - indexTip.y, 2)
    );
    
    return distance < 0.05; // Threshold for "touching"
}

// Check if forming closed fist
function isClosedFist(fingers) {
    return !fingers.thumb && !fingers.index && !fingers.middle && !fingers.ring && !fingers.pinky;
}

// Recognize ASL number gesture
function recognizeASLNumber(landmarks) {
    const fingers = countExtendedFingers(landmarks);
    const extendedCount = Object.values(fingers).filter(v => v).length;
    
    // Number 0: Closed fist or O-shape
    if (isOShape(landmarks)) {
        return { number: 0, confidence: 0.95 };
    }
    if (isClosedFist(fingers)) {
        return { number: 0, confidence: 0.85 };
    }
    
    // Number 1: Only index finger extended
    if (extendedCount === 1 && fingers.index) {
        return { number: 1, confidence: 0.95 };
    }
    
    // Number 2: Index and middle fingers extended
    if (extendedCount === 2 && fingers.index && fingers.middle && !fingers.thumb) {
        return { number: 2, confidence: 0.95 };
    }
    
    // Number 3: Thumb, index, and middle fingers extended
    if (extendedCount === 3 && fingers.thumb && fingers.index && fingers.middle) {
        return { number: 3, confidence: 0.95 };
    }
    
    // Number 4: Four fingers extended (not thumb)
    if (extendedCount === 4 && !fingers.thumb && fingers.index && fingers.middle && fingers.ring && fingers.pinky) {
        return { number: 4, confidence: 0.95 };
    }
    
    // Number 5: All five fingers extended
    if (extendedCount === 5) {
        return { number: 5, confidence: 0.95 };
    }
    
    // Number 6: Thumb and pinky extended
    if (extendedCount === 2 && fingers.thumb && fingers.pinky) {
        return { number: 6, confidence: 0.90 };
    }
    
    // Number 7: Thumb, ring, and pinky extended
    if (extendedCount === 3 && fingers.thumb && fingers.ring && fingers.pinky) {
        return { number: 7, confidence: 0.90 };
    }
    
    // Number 8: Thumb, middle, ring, and pinky extended
    if (extendedCount === 4 && fingers.thumb && fingers.middle && fingers.ring && fingers.pinky && !fingers.index) {
        return { number: 8, confidence: 0.90 };
    }
    
    // Number 9: Thumb and index forming a circle (similar to O but with specific intent)
    if (extendedCount === 3 && isOShape(landmarks) && fingers.middle && fingers.ring && fingers.pinky) {
        return { number: 9, confidence: 0.85 };
    }
    
    return { number: null, confidence: 0 };
}

// Process results from MediaPipe
function onResults(results) {
    // Set canvas size to match video
    canvasElement.width = videoElement.videoWidth;
    canvasElement.height = videoElement.videoHeight;
    
    // Clear canvas
    canvasCtx.save();
    canvasCtx.clearRect(0, 0, canvasElement.width, canvasElement.height);
    
    // Draw the video frame
    canvasCtx.drawImage(results.image, 0, 0, canvasElement.width, canvasElement.height);
    
    if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
        const landmarks = results.multiHandLandmarks[0];
        
        // Draw hand landmarks
        drawConnectors(canvasCtx, landmarks, HAND_CONNECTIONS, {
            color: '#00ff88',
            lineWidth: 4
        });
        drawLandmarks(canvasCtx, landmarks, {
            color: '#ff0077',
            lineWidth: 2,
            radius: 6
        });
        
        // Recognize gesture
        const prediction = recognizeASLNumber(landmarks);
        
        if (prediction.number !== null) {
            updatePrediction(prediction.number, prediction.confidence);
            updateStatus('Hand detected! Showing prediction.');
        } else {
            updatePrediction('—', 0);
            updateStatus('Hand detected, but no clear number gesture recognized.');
        }
    } else {
        updatePrediction('—', 0);
        updateStatus('No hand detected. Please show your hand to the camera.');
    }
    
    canvasCtx.restore();
}

// Update prediction display
function updatePrediction(number, confidence) {
    predictionElement.textContent = number;
    const confidencePercent = Math.round(confidence * 100);
    confidenceTextElement.textContent = confidencePercent + '%';
    confidenceBarElement.style.width = confidencePercent + '%';
    
    // Add animation effect when prediction changes
    if (number !== '—') {
        predictionElement.style.transform = 'scale(1.1)';
        setTimeout(() => {
            predictionElement.style.transform = 'scale(1)';
        }, 200);
    }
}

// Update status message
function updateStatus(message) {
    statusElement.textContent = message;
}

// Request camera permissions and initialize
async function startApp() {
    try {
        updateStatus('Requesting camera access...');
        
        // Request camera permissions
        const stream = await navigator.mediaDevices.getUserMedia({ 
            video: { 
                width: 1280, 
                height: 720,
                facingMode: 'user'
            } 
        });
        
        videoElement.srcObject = stream;
        
        // Wait for video to load
        await new Promise((resolve) => {
            videoElement.onloadedmetadata = () => {
                resolve();
            };
        });
        
        updateStatus('Initializing hand detection...');
        initializeHands();
        initializeCamera();
        
    } catch (error) {
        console.error('Error accessing camera:', error);
        updateStatus('❌ Error: Could not access camera. Please allow camera permissions and refresh.');
    }
}

// Start the app when page loads
window.addEventListener('load', () => {
    startApp();
});
