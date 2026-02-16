let mediaRecorder;
let audioChunks = [];
let recordedBlob = null;

// 🎤 Start Recording
document.getElementById("startBtn").onclick = async () => {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

  mediaRecorder = new MediaRecorder(stream);
  mediaRecorder.start();

  mediaRecorder.ondataavailable = (e) => {
    audioChunks.push(e.data);
  };

  alert("Recording started...");
};

// ⏹ Stop Recording
document.getElementById("stopBtn").onclick = () => {
  mediaRecorder.stop();

  mediaRecorder.onstop = () => {
    recordedBlob = new Blob(audioChunks, { type: "audio/wav" });
    audioChunks = [];
    alert("Recording saved!");
  };
};

// ✅ Check Score Button
document.getElementById("checkBtn").onclick = async () => {
  const fileInput = document.getElementById("audioFile");
  const formData = new FormData();

  // Priority: Recorded audio
  if (recordedBlob) {
    formData.append("audio", recordedBlob);
  }
  // Else uploaded file
  else if (fileInput.files.length > 0) {
    formData.append("audio", fileInput.files[0]);
  } else {
    alert("Please record or upload audio first!");
    return;
  }

  document.getElementById("result").innerText = "Checking... ⏳";

  const response = await fetch("http://localhost:5000/predict", {
    method: "POST",
    body: formData,
  });

  const data = await response.json();

  document.getElementById("result").innerText =
    "✅ Grammar Score: " + data.score;
};
