import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import * as faceapi from "face-api.js";

export default function RegisterEmployee() {
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [status, setStatus] = useState("OUT");
  const [descriptor, setDescriptor] = useState<number[] | null>(null);
  const [loadingModels, setLoadingModels] = useState(true);
  const [detecting, setDetecting] = useState(false);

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

      // Pixel を除外したカメラを選択
      const camera = devices.find(
        (d) => d.kind === "videoinput" && !d.label.includes("Pixel")
      );

      // カメラ起動
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { deviceId: camera?.deviceId || undefined }
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    };

    setup();

    // クリーンアップ（ページ離脱時にカメラ停止）
    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
        tracks.forEach((t) => t.stop());
      }
    };
  }, []);

  // 顔特徴量を取得
  const handleCaptureFace = async () => {
    if (!videoRef.current) return;
    if (loadingModels) {
      alert("モデル読み込み中です。少し待ってください。");
      return;
    }

    setDetecting(true);

    const options = new faceapi.TinyFaceDetectorOptions({
      inputSize: 160,
      scoreThreshold: 0.5,
    });

    const result = await faceapi
      .detectSingleFace(videoRef.current, options)
      .withFaceLandmarks()
      .withFaceDescriptor();

    setDetecting(false);

    if (!result) {
      alert("顔が検出できませんでした。もう一度試してください。");
      return;
    }

    const descArray = Array.from(result.descriptor);
    setDescriptor(descArray);
    alert("顔の特徴量を取得しました！");
  };

  // 登録処理
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!descriptor) {
      alert("顔の特徴量が未取得です。「顔を登録する」ボタンを押してください。");
      return;
    }

    const newEmployee = {
      id,
      name,
      descriptor,
      status,
      lastUpdate: new Date().toISOString(),
    };

    const res = await fetch("http://localhost:3001/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newEmployee),
    });

    if (res.ok) {
      alert("社員を登録しました！");
      navigate("/employees");
    } else {
      alert("登録に失敗しました");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>社員登録</h1>

      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <div style={{ marginBottom: "10px" }}>
          <label>ID：</label>
          <input
            type="text"
            value={id}
            onChange={(e) => setId(e.target.value)}
            required
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>名前：</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>ステータス：</label>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="IN">IN</option>
            <option value="OUT">OUT</option>
          </select>
        </div>

        <div style={{ marginTop: "20px", marginBottom: "10px" }}>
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
          onClick={handleCaptureFace}
          disabled={loadingModels || detecting}
          style={{ marginBottom: "10px" }}
        >
          {detecting ? "顔を解析中..." : "顔を登録する"}
        </button>

        {descriptor && (
          <p style={{ fontSize: "12px", color: "green" }}>
            顔特徴量を取得済み（長さ {descriptor.length}）
          </p>
        )}

        <div style={{ marginTop: "20px" }}>
          <button type="submit">社員を登録する</button>
        </div>
      </form>

      <button onClick={() => navigate("/")}>ホームに戻る</button>
    </div>
  );
}
