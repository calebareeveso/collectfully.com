"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CountUp from "react-countup";
import { ArrowLeft, X, AlertTriangle } from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────────────────

interface Clinic {
  id: number;
  name: string;
  country: string;
  region: string;
  lat: number;
  lng: number;
  status: "escalated" | "complete" | "attempting";
  face: string;
  faultDays: number;
  pregnantWomen: number;
  equipment: string;
  lastMessage: string;
  satisfaction: number;
  supplyShortage: boolean;
  responseTime: string;
}

interface FeedEvent {
  time: string;
  name: string;
  country: string;
  channel: string;
  message: string;
  type: string;
}

// ─── Static Data ─────────────────────────────────────────────────────────────

const STATIC_CLINICS: Clinic[] = [
  {
    id: 1,
    name: "St. Mary's Community Clinic",
    country: "Mali",
    region: "West Africa",
    lat: 12.65,
    lng: -8.0,
    status: "escalated",
    face: "https://i.pravatar.cc/60?img=1",
    faultDays: 21,
    pregnantWomen: 14,
    equipment: "Ultrasound",
    lastMessage: "The ultrasound has been broken for 3 weeks",
    satisfaction: 3,
    supplyShortage: false,
    responseTime: "2 min",
  },
  {
    id: 2,
    name: "Grace Community Health",
    country: "Nigeria",
    region: "West Africa",
    lat: 9.05,
    lng: 7.49,
    status: "complete",
    face: "https://i.pravatar.cc/60?img=2",
    faultDays: 0,
    pregnantWomen: 0,
    equipment: "Blood Pressure Monitor",
    lastMessage: "We ran out of test strips 6 days ago",
    satisfaction: 6,
    supplyShortage: true,
    responseTime: "5 min",
  },
  {
    id: 3,
    name: "Rajasthan Rural Centre",
    country: "India",
    region: "South Asia",
    lat: 27.02,
    lng: 74.21,
    status: "complete",
    face: "https://i.pravatar.cc/60?img=3",
    faultDays: 4,
    pregnantWomen: 0,
    equipment: "ECG Machine",
    lastMessage: "Device shows error code E4 every morning",
    satisfaction: 4,
    supplyShortage: false,
    responseTime: "8 min",
  },
  {
    id: 4,
    name: "Al-Nour Medical Post",
    country: "Sudan",
    region: "East Africa",
    lat: 15.55,
    lng: 32.53,
    status: "attempting",
    face: "https://i.pravatar.cc/60?img=4",
    faultDays: 0,
    pregnantWomen: 0,
    equipment: "Diagnostic Kit",
    lastMessage: "No signal. Retrying via SMS...",
    satisfaction: 0,
    supplyShortage: false,
    responseTime: "Pending",
  },
  {
    id: 5,
    name: "Clinique du Peuple",
    country: "DRC",
    region: "Central Africa",
    lat: -4.32,
    lng: 15.32,
    status: "complete",
    face: "https://i.pravatar.cc/60?img=5",
    faultDays: 12,
    pregnantWomen: 8,
    equipment: "Incubator",
    lastMessage: "Incubator temperature unstable since last month",
    satisfaction: 2,
    supplyShortage: false,
    responseTime: "12 min",
  },
  {
    id: 6,
    name: "Puskesmas Harapan",
    country: "Indonesia",
    region: "Southeast Asia",
    lat: -6.91,
    lng: 107.6,
    status: "complete",
    face: "https://i.pravatar.cc/60?img=6",
    faultDays: 0,
    pregnantWomen: 0,
    equipment: "Steriliser",
    lastMessage: "Everything working well this month",
    satisfaction: 8,
    supplyShortage: false,
    responseTime: "3 min",
  },
  {
    id: 7,
    name: "Centro de Salud Amazonia",
    country: "Bolivia",
    region: "Latin America",
    lat: -16.5,
    lng: -68.15,
    status: "escalated",
    face: "https://i.pravatar.cc/60?img=7",
    faultDays: 35,
    pregnantWomen: 22,
    equipment: "Foetal Doppler",
    lastMessage: "We have had no working foetal monitor for over a month",
    satisfaction: 1,
    supplyShortage: true,
    responseTime: "1 min",
  },
  {
    id: 8,
    name: "Thanh Hoa Commune Clinic",
    country: "Vietnam",
    region: "Southeast Asia",
    lat: 19.8,
    lng: 105.77,
    status: "complete",
    face: "https://i.pravatar.cc/60?img=8",
    faultDays: 2,
    pregnantWomen: 0,
    equipment: "Glucometer",
    lastMessage: "Glucometer calibration needed",
    satisfaction: 7,
    supplyShortage: false,
    responseTime: "6 min",
  },
  {
    id: 9,
    name: "Mwanakwerekwe Dispensary",
    country: "Tanzania",
    region: "East Africa",
    lat: -6.16,
    lng: 39.2,
    status: "attempting",
    face: "https://i.pravatar.cc/60?img=9",
    faultDays: 7,
    pregnantWomen: 5,
    equipment: "Pulse Oximeter",
    lastMessage: "Batteries not included in last supply kit",
    satisfaction: 5,
    supplyShortage: true,
    responseTime: "Pending",
  },
  {
    id: 10,
    name: "Bishkek Rural Post 4",
    country: "Kyrgyzstan",
    region: "Central Asia",
    lat: 42.87,
    lng: 74.59,
    status: "complete",
    face: "https://i.pravatar.cc/60?img=10",
    faultDays: 0,
    pregnantWomen: 0,
    equipment: "Thermometer Array",
    lastMessage: "All devices functioning. Staff need retraining.",
    satisfaction: 7,
    supplyShortage: false,
    responseTime: "9 min",
  },
  {
    id: 11,
    name: "Niamey Peripheral Clinic",
    country: "Niger",
    region: "West Africa",
    lat: 13.51,
    lng: 2.11,
    status: "escalated",
    face: "https://i.pravatar.cc/60?img=11",
    faultDays: 18,
    pregnantWomen: 19,
    equipment: "Ultrasound",
    lastMessage: "Second ultrasound broken this year. No replacements sent.",
    satisfaction: 2,
    supplyShortage: true,
    responseTime: "4 min",
  },
  {
    id: 12,
    name: "Sylhet District Health Post",
    country: "Bangladesh",
    region: "South Asia",
    lat: 24.89,
    lng: 91.87,
    status: "complete",
    face: "https://i.pravatar.cc/60?img=12",
    faultDays: 0,
    pregnantWomen: 0,
    equipment: "Nebuliser",
    lastMessage: "Nebuliser working but filter needs replacement",
    satisfaction: 6,
    supplyShortage: false,
    responseTime: "7 min",
  },
];

const LIVE_FEED_EVENTS: FeedEvent[] = [
  {
    time: "14:32",
    name: "Amara Diallo",
    country: "Mali",
    channel: "Call",
    message: '"The ultrasound has been broken for 3 weeks"',
    type: "escalation",
  },
  {
    time: "14:33",
    name: "Grace Okonkwo",
    country: "Nigeria",
    channel: "SMS",
    message: '"We ran out of test strips 6 days ago"',
    type: "warning",
  },
  {
    time: "14:35",
    name: "Priya Sharma",
    country: "India",
    channel: "Call",
    message: "Satisfaction: 4/10 | Equipment fault flagged",
    type: "complete",
  },
  {
    time: "14:36",
    name: "Fatima Al-Hassan",
    country: "Sudan",
    channel: "SMS",
    message: "No mobile signal \u2014 retrying...",
    type: "attempting",
  },
  {
    time: "14:38",
    name: "Jean-Baptiste Mwamba",
    country: "DRC",
    channel: "Call",
    message: '"Incubator temperature has been unstable"',
    type: "escalation",
  },
  {
    time: "14:40",
    name: "Carmen Quispe",
    country: "Bolivia",
    channel: "SMS",
    message: '"No foetal monitor for over a month"',
    type: "escalation",
  },
  {
    time: "14:41",
    name: "Nguyen Thi Lan",
    country: "Vietnam",
    channel: "Call",
    message: "Conversation complete \u2713",
    type: "complete",
  },
  {
    time: "14:43",
    name: "Amina Coulibaly",
    country: "Niger",
    channel: "SMS",
    message: '"Second ultrasound broken this year"',
    type: "escalation",
  },
  {
    time: "14:45",
    name: "Rahul Das",
    country: "Bangladesh",
    channel: "Call",
    message: "Satisfaction: 6/10 | Minor supply issue",
    type: "warning",
  },
  {
    time: "14:47",
    name: "Siti Rahayu",
    country: "Indonesia",
    channel: "SMS",
    message: "Conversation complete \u2713",
    type: "complete",
  },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

function statusColor(status: string) {
  if (status === "escalated") return "#ff4444";
  if (status === "complete") return "#00ff88";
  return "#ffaa00";
}

function feedBorderLeft(type: string) {
  if (type === "escalation") return "rgba(255,68,68,0.9)";
  if (type === "complete") return "rgba(255,255,255,0.3)";
  return "rgba(255,255,255,0.1)";
}

// ─── Main Component ──────────────────────────────────────────────────────────

export default function FogMapPage() {
  // Refs
  const globeContainerRef = useRef<HTMLDivElement>(null);
  const globeRef = useRef<any>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const feedIndexRef = useRef(0);

  // State
  const [introPhase, setIntroPhase] = useState(0);
  const [introComplete, setIntroComplete] = useState(false);
  const [selectedClinic, setSelectedClinic] = useState<Clinic | null>(null);
  const [feedItems, setFeedItems] = useState<(FeedEvent & { _key: number })[]>(
    [],
  );
  const [cameraError, setCameraError] = useState(false);
  const [isPointing, setIsPointing] = useState(false);
  const [fingerPosition, setFingerPosition] = useState<{
    x: number;
    y: number;
  } | null>(null);
  const [barsVisible, setBarsVisible] = useState(false);

  // ─── Effect: Intro Sequence ──────────────────────────────────────────────

  useEffect(() => {
    if (introPhase < 4) {
      const duration = introPhase === 3 ? 3500 : 1500;
      const timer = setTimeout(() => setIntroPhase((p) => p + 1), duration);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => setIntroComplete(true), 500);
      return () => clearTimeout(timer);
    }
  }, [introPhase]);

  // ─── Effect: Bars animate after intro ─────────────────────────────────────

  useEffect(() => {
    if (introComplete) {
      const timer = setTimeout(() => setBarsVisible(true), 300);
      return () => clearTimeout(timer);
    }
  }, [introComplete]);

  // ─── Effect: Globe Setup ─────────────────────────────────────────────────

  useEffect(() => {
    let globe: any = null;
    let destroyed = false;

    import("globe.gl").then(({ default: GlobeGL }) => {
      if (destroyed || !globeContainerRef.current) return;

      const globeSize = Math.min(window.innerWidth, window.innerHeight) * 1.1;

      globe = new GlobeGL(globeContainerRef.current)
        .backgroundColor("rgba(0,0,0,0)")
        .globeImageUrl("//unpkg.com/three-globe/example/img/earth-night.jpg")
        .bumpImageUrl("//unpkg.com/three-globe/example/img/earth-topology.png")
        .atmosphereColor("#ffffff")
        .atmosphereAltitude(0.06)
        .width(Math.floor(globeSize))
        .height(Math.floor(globeSize))
        .pointsData(STATIC_CLINICS)
        .pointLat((d: any) => d.lat)
        .pointLng((d: any) => d.lng)
        .pointColor((d: any) => statusColor(d.status))
        .pointAltitude((d: any) => (d.status === "escalated" ? 0.08 : 0.04))
        .pointRadius((d: any) => (d.status === "escalated" ? 0.8 : 0.5))
        .pointLabel((d: any) => `${d.name} \u2014 ${d.country}`)
        .arcsData(
          STATIC_CLINICS.map((c) => ({
            startLat: 0,
            startLng: 0,
            endLat: c.lat,
            endLng: c.lng,
            color: statusColor(c.status)
              .replace(")", ",0.6)")
              .replace("rgb(", "rgba("),
            stroke: 0.5,
            dashLength: 0.4,
            dashGap: 0.2,
            dashAnimateTime: 2000 + Math.random() * 1000,
          })),
        )
        .arcStartLat((d: any) => d.startLat)
        .arcStartLng((d: any) => d.startLng)
        .arcEndLat((d: any) => d.endLat)
        .arcEndLng((d: any) => d.endLng)
        .arcColor((d: any) => d.color)
        .arcStroke((d: any) => d.stroke)
        .arcDashLength((d: any) => d.dashLength)
        .arcDashGap((d: any) => d.dashGap)
        .arcDashAnimateTime((d: any) => d.dashAnimateTime)
        .onPointClick((point: any) => {
          setSelectedClinic(point as Clinic);
          if (globe.controls()) {
            globe.controls().autoRotate = false;
            setTimeout(() => {
              if (globe && globe.controls()) globe.controls().autoRotate = true;
            }, 3000);
          }
        });

      globe.pointOfView({ lat: 10, lng: 20, altitude: 2.5 });

      if (globe.controls()) {
        globe.controls().autoRotate = true;
        globe.controls().autoRotateSpeed = 0.4;
      }

      globeRef.current = globe;
    });

    return () => {
      destroyed = true;
      if (globe) {
        if (typeof globe._destructor === "function") globe._destructor();
      }
      if (globeContainerRef.current) {
        globeContainerRef.current.innerHTML = "";
      }
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (globeRef.current) {
        const globeSize = Math.min(window.innerWidth, window.innerHeight) * 1.1;
        globeRef.current.width(Math.floor(globeSize));
        globeRef.current.height(Math.floor(globeSize));
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const idx = feedIndexRef.current % LIVE_FEED_EVENTS.length;
      const newItem = { ...LIVE_FEED_EVENTS[idx], _key: feedIndexRef.current };
      feedIndexRef.current++;
      setFeedItems((prev) => [...prev, newItem].slice(-8));
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let camera: any = null;

    const setup = async () => {
      try {
        const { Hands } = await import("@mediapipe/hands");
        const { Camera } = await import("@mediapipe/camera_utils");

        if (!videoRef.current) return;
        const video = videoRef.current;

        const hands = new Hands({
          locateFile: (file: string) =>
            `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`,
        });

        hands.setOptions({
          maxNumHands: 1,
          modelComplexity: 1,
          minDetectionConfidence: 0.5,
          minTrackingConfidence: 0.5,
        });

        hands.onResults((results: any) => {
          if (
            results.multiHandLandmarks &&
            results.multiHandLandmarks.length > 0
          ) {
            const landmarks = results.multiHandLandmarks[0];
            const fingertip = landmarks[8];
            const fingerMcp = landmarks[6];
            setFingerPosition({ x: 1 - fingertip.x, y: fingertip.y });
            if (globeRef.current) {
              const lng = (fingertip.x - 0.5) * 360;
              const lat = (fingertip.y - 0.5) * -90;
              globeRef.current.pointOfView({ lng, lat }, 100);
            }
            setIsPointing(fingertip.y < fingerMcp.y - 0.05);
          } else {
            setIsPointing(false);
            setFingerPosition(null);
          }
        });

        camera = new Camera(video, {
          onFrame: async () => {
            await hands.send({ image: video });
          },
          width: 640,
          height: 480,
        });

        await camera.start();
      } catch {
        setCameraError(true);
      }
    };

    setup();
    return () => {
      if (camera) {
        try {
          camera.stop();
        } catch {}
      }
    };
  }, []);

  const activeAgents = STATIC_CLINICS.filter(
    (c) => c.status !== "attempting",
  ).length;

  // ─── Render ──────────────────────────────────────────────────────────────

  return (
    <div
      className="fixed inset-0 bg-black overflow-hidden"
      style={{
        fontFamily: "'JetBrains Mono', 'Fira Code', 'Courier New', monospace",
      }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;600;700&display=swap"
        rel="stylesheet"
      />

      <style>{`
        @keyframes fogDrift1 {
          0% { transform: translateX(0) translateY(0); opacity: 0.6; }
          100% { transform: translateX(120px) translateY(-30px); opacity: 1; }
        }
        @keyframes fogDrift2 {
          0% { transform: translateX(0) translateY(0); opacity: 0.4; }
          100% { transform: translateX(-80px) translateY(-20px); opacity: 0.8; }
        }
        @keyframes fogDrift3 {
          0% { transform: translateX(0) translateY(0); opacity: 0.5; }
          100% { transform: translateX(60px) translateY(-40px); opacity: 0.9; }
        }
        @keyframes scanlines {
          0% { background-position: 0 0; }
          100% { background-position: 0 100px; }
        }
      `}</style>

      {/* z-0: Webcam — grayscale, dark, ghostlike */}
      {!cameraError && (
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="fixed inset-0 w-full h-full object-cover"
          style={{
            transform: "scaleX(-1)",
            filter: "grayscale(100%) brightness(0.35) contrast(1.2)",
            zIndex: 0,
          }}
        />
      )}

      <canvas ref={canvasRef} width={1} height={1} className="hidden" />

      {/* z-[1]: Dark edge blending — feathers video into black */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          zIndex: 1,
          background:
            "radial-gradient(ellipse at center, transparent 20%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.85) 75%, rgba(0,0,0,1) 100%)",
        }}
      />
      <div
        className="fixed top-0 left-0 right-0 pointer-events-none"
        style={{
          zIndex: 1,
          height: "18vh",
          background:
            "linear-gradient(to bottom, rgba(0,0,0,1) 0%, transparent 100%)",
        }}
      />
      <div
        className="fixed bottom-0 left-0 right-0 pointer-events-none"
        style={{
          zIndex: 1,
          height: "22vh",
          background:
            "linear-gradient(to top, rgba(0,0,0,1) 0%, transparent 100%)",
        }}
      />
      <div
        className="fixed top-0 left-0 bottom-0 pointer-events-none"
        style={{
          zIndex: 1,
          width: "12vw",
          background:
            "linear-gradient(to right, rgba(0,0,0,1) 0%, transparent 100%)",
        }}
      />
      <div
        className="fixed top-0 right-0 bottom-0 pointer-events-none"
        style={{
          zIndex: 1,
          width: "18vw",
          background:
            "linear-gradient(to left, rgba(0,0,0,1) 0%, transparent 100%)",
        }}
      />

      {/* z-[2]: Film grain */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          zIndex: 2,
          backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(255,255,255,0.008) 3px, rgba(255,255,255,0.008) 4px)`,
          animation: "scanlines 12s linear infinite",
        }}
      />

      {/* z-[3]: Fog wisps */}
      <div
        className="fixed inset-0 pointer-events-none overflow-hidden"
        style={{ zIndex: 3 }}
      >
        <div
          style={{
            position: "absolute",
            bottom: "10%",
            left: "-20%",
            width: "80%",
            height: "300px",
            background:
              "radial-gradient(ellipse, rgba(255,255,255,0.04) 0%, transparent 70%)",
            filter: "blur(60px)",
            animation: "fogDrift1 25s ease-in-out infinite alternate",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "5%",
            right: "-10%",
            width: "60%",
            height: "250px",
            background:
              "radial-gradient(ellipse, rgba(255,255,255,0.03) 0%, transparent 70%)",
            filter: "blur(80px)",
            animation: "fogDrift2 30s ease-in-out infinite alternate",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "0%",
            left: "20%",
            width: "60%",
            height: "200px",
            background:
              "radial-gradient(ellipse, rgba(240,240,255,0.05) 0%, transparent 70%)",
            filter: "blur(50px)",
            animation: "fogDrift3 20s ease-in-out infinite alternate",
          }}
        />
      </div>

      {/* z-[5]: Vignette */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          zIndex: 5,
          background:
            "radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.4) 70%, rgba(0,0,0,0.8) 100%)",
        }}
      />

      {/* z-[6]: Bottom fog bank */}
      <div
        className="fixed bottom-0 left-0 right-0 pointer-events-none"
        style={{
          zIndex: 6,
          height: "45vh",
          background:
            "linear-gradient(to top, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.03) 40%, transparent 100%)",
          filter: "blur(2px)",
        }}
      />

      {/* z-[9]: Globe glow */}
      <div
        className="fixed pointer-events-none"
        style={{
          width: "50vw",
          height: "50vw",
          background:
            "radial-gradient(ellipse, rgba(255,255,255,0.04) 0%, rgba(200,220,255,0.02) 40%, transparent 70%)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          zIndex: 9,
        }}
      />

      {/* z-10: Globe */}
      <div
        ref={globeContainerRef}
        className="fixed inset-0 flex items-center justify-center"
        style={{ zIndex: 10, pointerEvents: introComplete ? "auto" : "none" }}
      />

      {/* z-[15]: Master Agent — minimal */}
      <div
        className="fixed pointer-events-none"
        style={{
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          zIndex: 15,
        }}
      >
        <div className="flex flex-col items-center gap-3">
          <div
            className="relative flex items-center justify-center"
            style={{ width: 48, height: 48 }}
          >
            <div
              className="absolute rounded-full"
              style={{
                width: 48,
                height: 48,
                border: "1px solid rgba(255,255,255,0.2)",
              }}
            />
            <div
              className="absolute rounded-full animate-ping"
              style={{
                width: 48,
                height: 48,
                border: "1px solid rgba(255,255,255,0.08)",
                animationDuration: "4s",
              }}
            />
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "white",
                boxShadow: "0 0 12px rgba(255,255,255,0.6)",
              }}
            />
          </div>
          <div className="text-center">
            <div className="font-mono text-white text-xs tracking-[0.3em]">
              MASTER AGENT
            </div>
            <div className="font-mono text-gray-600 text-xs tracking-widest mt-0.5">
              COLLECTFULLY.AI
            </div>
          </div>
        </div>
      </div>

      {/* z-20: Left Panel — TRANSPARENT, no opaque bg */}
      <div
        className="fixed left-0 top-0 bottom-0 w-72 flex flex-col pt-16 p-4"
        style={{
          zIndex: 20,
          backdropFilter: "blur(8px)",
          // borderRight: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <div className="mb-3">
          <h2
            className="uppercase text-white"
            style={{
              letterSpacing: "0.3em",
              fontSize: "11px",
              fontWeight: "400",
            }}
          >
            Live Agent Feed
          </h2>
        </div>

        <div className="flex-1 overflow-hidden flex flex-col justify-end gap-0">
          <AnimatePresence initial={false}>
            {feedItems.map((event) => (
              <motion.div
                key={event._key}
                initial={{ opacity: 0, y: 30, height: 0 }}
                animate={{ opacity: 1, y: 0, height: "auto" }}
                exit={{ opacity: 0, y: -20, height: 0 }}
                transition={{ duration: 0.4 }}
                style={{
                  borderLeft: `2px solid ${feedBorderLeft(event.type)}`,
                  borderBottom: "1px solid rgba(255,255,255,0.04)",
                  padding: "8px 10px",
                }}
              >
                <div className="flex items-center gap-2">
                  <span className="text-[9px] text-gray-600">{event.time}</span>
                  <span className="text-[10px] text-white font-normal truncate">
                    {event.name}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="text-[9px] text-gray-500">
                    {event.country}
                  </span>
                  <span
                    className="text-[8px] px-1 py-0.5 rounded text-gray-300"
                    style={{
                      background: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(255,255,255,0.1)",
                    }}
                  >
                    {event.channel}
                  </span>
                </div>
                <p className="text-[9px] text-gray-500 italic mt-0.5 truncate">
                  {event.message}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* z-20: Right Panel — TRANSPARENT, scrollable */}
      <div
        className="fixed right-0 top-0 bottom-0 w-80 flex flex-col pt-16 pb-4 px-4 overflow-y-auto"
        style={{
          zIndex: 20,
          backdropFilter: "blur(8px)",
          // borderLeft: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div className="flex flex-col gap-3">
          <StatBlock label="Equipment Fault Reports" value={47} />
          <StatBlock label="SMS Response Rate" value={84} suffix="%" />
          <StatBlock label="Supply Shortages Reported" value={23} />
          <StatBlock label="Escalations Flagged" value={6} pulse />

          {/* Women Affected — only red number */}
          <div
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: "4px",
              padding: "12px 16px",
            }}
          >
            <div className="text-xs text-gray-500 uppercase tracking-widest mb-1">
              Women Affected by Faults
            </div>
            <div
              className="text-5xl font-bold"
              style={{
                color: "#ff4444",
                textShadow: "0 0 30px rgba(255,68,68,0.8)",
              }}
            >
              <CountUp end={12400} duration={2.5} separator="," />
            </div>
          </div>

          <StatBlock label="Conversations Complete" value={8} />

          <div
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: "4px",
              padding: "12px 16px",
            }}
          >
            <div className="text-xs text-gray-500 uppercase tracking-widest mb-1">
              Avg Response Time
            </div>
            <div
              className="text-lg font-bold text-white"
              style={{ textShadow: "0 0 20px rgba(255,255,255,0.4)" }}
            >
              4.2 min
            </div>
          </div>

          {/* Legend */}
          <div className="mt-1 flex flex-col gap-1.5">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-red-500" />
              <span className="text-[9px] text-gray-400">
                Escalated / Fault flagged
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-white" />
              <span className="text-[9px] text-gray-400">
                Conversation complete
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-gray-500" />
              <span className="text-[9px] text-gray-400">
                In progress / Attempting
              </span>
            </div>
          </div>

          {/* Response Rate by Channel */}
          <div
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: "4px",
              padding: "12px 16px",
            }}
          >
            <div className="text-xs text-gray-500 uppercase tracking-widest mb-2">
              Response Rate by Channel
            </div>
            <div className="flex flex-col gap-2">
              <BarRow
                label="Call"
                value={94}
                barColor="rgba(255,255,255,0.8)"
                animate={barsVisible}
              />
              <BarRow
                label="SMS"
                value={84}
                barColor="rgba(255,255,255,0.6)"
                animate={barsVisible}
              />
              <div>
                <BarRow
                  label="Web Form"
                  value={15}
                  barColor="rgba(255,68,68,0.7)"
                  animate={barsVisible}
                  slow
                />
                <span
                  className="text-[7px] italic ml-9"
                  style={{ color: "rgba(255,68,68,0.6)" }}
                >
                  Legacy method
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* z-30: Selected Clinic Dossier */}
      <AnimatePresence>
        {selectedClinic && (
          <motion.div
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 60, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 w-96"
            style={{
              zIndex: 30,
              background: "rgba(0,0,0,0.85)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderTop:
                selectedClinic.status === "escalated"
                  ? "1px solid rgba(255,68,68,0.6)"
                  : "1px solid rgba(255,255,255,0.2)",
              borderRadius: "2px",
              padding: "16px",
            }}
          >
            <div className="text-xs text-gray-700 tracking-[0.3em] uppercase mb-2">
              DOSSIER
            </div>

            {selectedClinic.status === "escalated" && (
              <div
                className="text-[9px] font-bold animate-pulse mb-2 inline-block px-2 py-0.5 rounded-sm"
                style={{
                  color: "#ff4444",
                  background: "rgba(255,68,68,0.1)",
                  border: "1px solid rgba(255,68,68,0.3)",
                }}
              >
                &#9888; ESCALATED
              </div>
            )}

            <button
              onClick={() => setSelectedClinic(null)}
              className="absolute top-3 right-3 text-gray-600 hover:text-gray-300"
            >
              <X className="size-4" />
            </button>

            <div className="flex items-center gap-3 mb-3">
              <img
                src={selectedClinic.face}
                alt={selectedClinic.name}
                className="w-12 h-12 rounded-full"
                style={{
                  filter: "grayscale(100%)",
                  border: "1px solid rgba(255,255,255,0.2)",
                }}
              />
              <div>
                <div className="text-sm text-white font-light tracking-wider">
                  {selectedClinic.name}
                </div>
                <div className="text-[10px] text-gray-500">
                  {selectedClinic.country}
                </div>
              </div>
              <span
                className="ml-auto text-[9px] px-2 py-0.5 rounded-sm uppercase tracking-wider"
                style={{
                  color: statusColor(selectedClinic.status),
                  borderWidth: 1,
                  borderColor: statusColor(selectedClinic.status),
                }}
              >
                {selectedClinic.status}
              </span>
            </div>

            <p className="text-xs text-gray-400 italic mb-2">
              &ldquo;{selectedClinic.lastMessage}&rdquo;
            </p>
            <div className="text-[10px] text-gray-500 mb-1">
              Equipment:{" "}
              <span className="text-gray-300">{selectedClinic.equipment}</span>
            </div>

            {selectedClinic.faultDays > 0 && (
              <div className="flex items-center gap-1.5 text-[10px] text-red-400 my-1">
                <AlertTriangle className="size-3" />
                Fault unresolved for {selectedClinic.faultDays} days
              </div>
            )}
            {selectedClinic.pregnantWomen > 0 && (
              <div className="flex items-center gap-1.5 text-[10px] text-red-400 font-bold my-1">
                <AlertTriangle className="size-3" />
                {selectedClinic.pregnantWomen} pregnant women affected
              </div>
            )}

            <div className="mt-2">
              <div className="text-[9px] text-gray-500 mb-1">
                Satisfaction: {selectedClinic.satisfaction}/10
              </div>
              <div
                className="h-1.5 rounded-full overflow-hidden"
                style={{ background: "rgba(255,255,255,0.06)" }}
              >
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${selectedClinic.satisfaction * 10}%`,
                    backgroundColor:
                      selectedClinic.satisfaction <= 3
                        ? "#f87171"
                        : selectedClinic.satisfaction <= 6
                          ? "rgba(255,255,255,0.4)"
                          : "rgba(255,255,255,0.7)",
                  }}
                />
              </div>
            </div>
            <div className="text-[9px] text-gray-500 mt-2">
              Response time: {selectedClinic.responseTime}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* z-30: Gesture Control */}
      <div
        className="fixed bottom-6 left-1/2 transform -translate-x-1/2 flex items-center gap-3 px-5 py-2.5 font-mono text-xs"
        style={{
          zIndex: 30,
          backdropFilter: "blur(8px)",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: "2px",
        }}
      >
        <span className="relative flex h-1.5 w-1.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-40" />
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-white" />
        </span>
        <span className="text-gray-500 tracking-widest">GESTURE CONTROL</span>
        <span
          className={`tracking-widest ${isPointing ? "text-white" : "text-gray-500"}`}
        >
          {isPointing
            ? "\u25CF POINTING DETECTED"
            : "\u25CB RAISE FINGER TO NAVIGATE"}
        </span>
      </div>

      {/* z-[35]: Crosshair */}
      {isPointing && fingerPosition && (
        <div
          className="fixed pointer-events-none"
          style={{
            zIndex: 35,
            left: `${fingerPosition.x * 100}%`,
            top: `${fingerPosition.y * 100}%`,
            transform: "translate(-50%, -50%)",
          }}
        >
          <div className="relative" style={{ width: 40, height: 40 }}>
            <div
              className="absolute top-1/2 left-0 right-0 h-px"
              style={{ background: "rgba(255,255,255,0.5)" }}
            />
            <div
              className="absolute left-1/2 top-0 bottom-0 w-px"
              style={{ background: "rgba(255,255,255,0.5)" }}
            />
            <div
              className="absolute inset-2 rounded-full"
              style={{
                border: "1px solid rgba(255,255,255,0.4)",
                boxShadow: "0 0 10px rgba(255,255,255,0.2)",
              }}
            />
          </div>
        </div>
      )}

      {/* z-40: Top Bar */}
      <div
        className="fixed top-0 left-0 right-0 flex items-center justify-between px-8 py-5 w-full"
        style={{
          zIndex: 40,
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.8) 0%, transparent 100%)",
        }}
      >
        <div className="text-center mx-auto">
          <div className="font-mono text-white tracking-[0.5em] text-lg font-light">
            THE OFFLINE FOG
          </div>
          <div className="font-mono text-gray-600 tracking-[0.2em] text-[10px] mt-1 max-w-md">
            SURVEYS FAIL OFFLINE. AI AGENTS CALL AND TEXT INSTEAD.
          </div>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs text-gray-500 tracking-widest">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-40" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-white" />
          </span>
          AGENTS ACTIVE
          <span className="text-white">{activeAgents}</span>
        </div>
      </div>

      {/* z-50: Intro Sequence */}
      <AnimatePresence>
        {!introComplete && (
          <motion.div
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="fixed inset-0 bg-black flex flex-col items-center justify-center"
            style={{ zIndex: 50 }}
          >
            <AnimatePresence mode="wait">
              {introPhase === 0 && (
                <IntroCard key="card0">
                  <span className="text-8xl md:text-9xl font-bold text-white font-mono">
                    <CountUp end={3.2} decimals={1} duration={0.8} />B
                  </span>
                  <span className="text-lg text-gray-500 mt-4 tracking-widest uppercase">
                    People have no reliable internet
                  </span>
                  <span className="absolute bottom-8 right-8 text-xs text-gray-700 tracking-widest">
                    GSMA 2024
                  </span>
                </IntroCard>
              )}
              {introPhase === 1 && (
                <IntroCard key="card1">
                  <span className="text-8xl md:text-9xl font-bold text-white font-mono">
                    <CountUp end={70} duration={0.8} />%
                  </span>
                  <span className="text-lg text-gray-500 mt-4 tracking-widest uppercase">
                    of medical equipment lies idle or broken
                  </span>
                  <span className="absolute bottom-8 right-8 text-xs text-gray-700 tracking-widest">
                    WHO
                  </span>
                </IntroCard>
              )}
              {introPhase === 2 && (
                <IntroCard key="card2">
                  <span className="text-8xl md:text-9xl font-bold text-white font-mono">
                    $<CountUp end={0} duration={0.3} />
                  </span>
                  <span className="text-lg text-gray-500 mt-4 tracking-widest uppercase">
                    of feedback reaches the funders
                  </span>
                </IntroCard>
              )}
              {introPhase === 3 && (
                <IntroCard key="card3">
                  <motion.span
                    className="text-3xl md:text-4xl font-bold text-gray-500 font-mono tracking-widest"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    They sent a web form.
                  </motion.span>
                  <motion.div
                    className="text-5xl font-mono text-white mt-8 tracking-widest font-bold"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.0 }}
                  >
                    WE DIDN&apos;T.
                  </motion.div>
                </IntroCard>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Sub-components ──────────────────────────────────────────────────────────

function IntroCard({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="relative flex flex-col items-center justify-center text-center px-8 w-full h-full"
    >
      {children}
    </motion.div>
  );
}

function StatBlock({
  label,
  value,
  suffix,
  pulse,
}: {
  label: string;
  value: number;
  suffix?: string;
  pulse?: boolean;
}) {
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: "4px",
        padding: "12px 16px",
      }}
    >
      <span className="text-xs text-gray-500 uppercase tracking-widest">
        {label}
      </span>
      <div
        className={`text-lg font-bold text-white ${pulse ? "animate-pulse" : ""}`}
        style={{ textShadow: "0 0 20px rgba(255,255,255,0.4)" }}
      >
        <CountUp
          end={value}
          duration={2.5}
          separator=","
          suffix={suffix || ""}
        />
      </div>
    </div>
  );
}

function BarRow({
  label,
  value,
  barColor,
  animate,
  slow,
}: {
  label: string;
  value: number;
  barColor: string;
  animate?: boolean;
  slow?: boolean;
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-[9px] text-gray-400 w-7 text-right">{label}</span>
      <div
        className="flex-1 h-2 rounded-full overflow-hidden"
        style={{ background: "rgba(255,255,255,0.06)" }}
      >
        <div
          className="h-full rounded-full"
          style={{
            width: animate ? `${value}%` : "0%",
            background: barColor,
            transition: `width ${slow ? "2s" : "1.5s"} ${slow ? "ease-in" : "ease-out"}`,
          }}
        />
      </div>
      <span className="text-[9px] text-gray-400 w-7">{value}%</span>
    </div>
  );
}
