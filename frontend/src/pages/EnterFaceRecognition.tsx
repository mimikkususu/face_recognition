// src/pages/FaceRecognition.tsx

import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import * as faceapi from "face-api.js";

export default function EnterFaceRecognition() {
  const [loadingModels, setLoadingModels] = useState(true);
  const [detecting, setDetecting] = useState(false);
  const [message, setMessage] = useState("");

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const navigate = useNavigate();

  // モデル読み込み & カメラ起動
  useEffect(() => {
    const setup = async () => {
      setLoadingModels(true);

      // face-api モデル読み込み
      await Promise.all([
        faceapi.nets.tinyFaceDetector.loadFromUri("/models"),
        faceapi.nets.faceLandmark68Net.loadFromUri("/models"),
        faceapi.nets.faceRecognitionNet.loadFromUri("/models"),
      ]);

      setLoadingModels(false);

      // カメラ一覧取得
      const devices = await navigator.mediaDevices.enumerateDevices();
      const camera = devices.find(
        (d) => d.kind === "videoinput" && !d.label.includes("Pixel")
      );

      // カメラ起動
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { deviceId: camera?.deviceId || undefined },
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    };

    setup();

    // クリーンアップ
    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
        tracks.forEach((t) => t.stop());
      }
    };
  }, []);

  // 顔認証処理（バックエンドに descriptor を送るだけ）
  const handleRecognize = async () => {
    if (!videoRef.current) return;

    if (loadingModels) {
      alert("モデル読み込み中です。少し待ってください。");
      return;
    }

    setDetecting(true);
    setMessage("");

    const options = new faceapi.TinyFaceDetectorOptions({
      inputSize: 160,
      scoreThreshold: 0.5,
    });

    // 顔検出＋特徴量生成
    const result = await faceapi
      .detectSingleFace(videoRef.current, options)
      .withFaceLandmarks()
      .withFaceDescriptor();

    setDetecting(false);

    if (!result) {
      setMessage("顔が検出できませんでした。もう一度試してください。");
      return;
    }else{
      setMessage("顔検出が成功しました。");
    }

    const descriptor = Array.from(result.descriptor);

    // バックエンドへ送信（enterRouter に準拠）
    const res = await fetch("http://localhost:3001/api/enter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ descriptor }),
    });

    const data = await res.json();
    console.log(data)

    if (!res.ok) {
      setMessage(data.error || "認証に失敗しました。");
      return;
    }

    // 認証成功
    setMessage(
      `認証成功：${data.employee.name} さんが IN になりました（距離: ${data.distance.toFixed(
        3
      )}）`
    );
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>顔認証（入室処理）</h1>

      <div style={{ marginBottom: "20px" }}>
        <p>カメラ映像：</p>
        <video
          ref={videoRef}
          width={260}
          height={200}
          autoPlay
          muted
          style={{ border: "1px solid #ccc" }}
        />
      </div>

      <button
        type="button"
        onClick={handleRecognize}
        disabled={loadingModels || detecting}
        style={{ marginBottom: "10px" }}
      >
        {detecting ? "認証中..." : "顔で入室する"}
      </button>

      {message && (
        <p style={{ marginTop: "10px", fontSize: "14px" }}>{message}</p>
      )}

      <button onClick={() => navigate("/")}>ホームに戻る</button>
    </div>
  );
}
