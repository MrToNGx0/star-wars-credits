import React, { useEffect, useState, useMemo } from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  Img,
  staticFile,
} from "remotion";
import { Supporter, StarWarsCrawlProps } from "../types/supporter";

export const StarWarsCrawl: React.FC<StarWarsCrawlProps> = ({
  subtitle = "SPECIAL THANKS TO",
  supporters: initialSupporters = [],
  dataSourceUrl,
}) => {
  const frame = useCurrentFrame();
  const { height, durationInFrames } = useVideoConfig();
  const [fetchedSupporters, setFetchedSupporters] = useState<
    Supporter[] | null
  >(null);
  const [isLoading, setIsLoading] = useState(!!dataSourceUrl);

  // #5 Dynamic Data Fetching
  useEffect(() => {
    if (dataSourceUrl) {
      setIsLoading(true);
      fetch(dataSourceUrl)
        .then((res) => {
          if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
          return res.json();
        })
        .then((data) => {
          setFetchedSupporters(data);
          setIsLoading(false);
        })
        .catch((err) => {
          console.error("Failed to fetch supporters:", err);
          setIsLoading(false);
        });
    }
  }, [dataSourceUrl]);

  const rawSupporters = fetchedSupporters || initialSupporters;

  const sortedSupporters = useMemo(() => {
    if (!rawSupporters.length) return [];
    return [...rawSupporters].sort((a, b) => {
      const getDays = (s: Supporter) => {
        if (!s.durationTotal) return 0;
        const amount = s.durationTotal.amount;
        if (s.durationTotal.timeUnit?.includes("DAY")) return amount;
        if (s.durationTotal.timeUnit?.includes("MONTH")) return amount * 30;
        if (s.durationTotal.timeUnit?.includes("YEAR")) return amount * 365;
        return amount;
      };
      return getDays(b) - getDays(a);
    });
  }, [rawSupporters]);

  // Crawl animation
  const crawlEndTime = durationInFrames * 0.85;
  const translateY = interpolate(
    frame,
    [0, crawlEndTime],
    [height, -height * 6],
    {
      extrapolateRight: "clamp",
    },
  );

  const endScreenOpacity = interpolate(
    frame,
    [crawlEndTime - 30, crawlEndTime + 30],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const blurAmount = frame > 0 && frame < crawlEndTime ? 0.5 : 0;
  const parallaxY = interpolate(frame, [0, durationInFrames], [0, -400]);

  // Pulse effect calculation for Top 3
  const pulseScale = interpolate(Math.sin(frame / 10), [-1, 1], [1, 1.1]);
  const pulseOpacity = interpolate(Math.sin(frame / 10), [-1, 1], [0.4, 0.8]);

  if (isLoading && rawSupporters.length === 0) {
    return (
      <AbsoluteFill style={{ backgroundColor: "black", justifyContent: "center", alignItems: "center", color: "white" }}>
        <h2 style={{ fontFamily: "Montserrat", letterSpacing: 5 }}>LOADING SUPPORTERS...</h2>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#050505",
        color: "white",
        fontFamily: "'Montserrat', sans-serif",
        overflow: "hidden",
      }}
    >
      <AbsoluteFill>
        <Img
          src={staticFile("background.webp")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 0.3,
          }}
        />
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          transform: `translateY(${parallaxY}px)`,
          backgroundImage: "radial-gradient(circle, white 1px, transparent 0)",
          backgroundSize: "120px 120px",
          opacity: 0.15,
        }}
      />

      <AbsoluteFill
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.8) 0%, transparent 20%, transparent 80%, rgba(0,0,0,0.8) 100%)",
        }}
      />

      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          perspective: "600px",
          display: "flex",
          justifyContent: "center",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)",
          maskImage:
            "linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)",
          opacity: 1 - endScreenOpacity,
        }}
      >
        <div
          style={{
            width: "90%",
            textAlign: "center",
            transform: `rotateX(25deg) translateY(${translateY}px)`,
            transformOrigin: "50% 100%",
            filter: `blur(${blurAmount}px)`,
          }}
        >
          <div
            style={{ textAlign: "center", marginBottom: 150, paddingTop: 100 }}
          >
            <h1
              style={{
                fontSize: 100,
                color: "white",
                margin: "20px 0",
                letterSpacing: "15px",
                textTransform: "uppercase",
                fontWeight: 900,
                textShadow: "0 0 30px rgba(255, 255, 255, 0.5)",
              }}
            >
              {subtitle}
            </h1>
            <div
              style={{
                width: 200,
                height: 4,
                backgroundColor: "white",
                margin: "40px auto",
                opacity: 0.7,
                boxShadow: "0 0 15px white",
              }}
            />
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 120,
              alignItems: "center",
            }}
          >
            {sortedSupporters.map((supporter, i) => {
              const isTop3 = i < 3;
              const isRank1 = i === 0;
              const rankColor = isRank1 
                ? "#FFD700" 
                : i === 1 
                  ? "#C0C0C0" 
                  : i === 2 
                    ? "#CD7F32" 
                    : "white";

              return (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: isTop3 ? 60 : 50,
                    width: "100%",
                    transform: `scale(${isTop3 ? 1.15 : 1})`,
                  }}
                >
                  <div style={{ position: "relative" }}>
                    {isTop3 && (
                      <div
                        style={{
                          position: "absolute",
                          width: "130%",
                          height: "130%",
                          top: "-15%",
                          left: "-15%",
                          borderRadius: "50%",
                          background: `radial-gradient(circle, ${rankColor}88 0%, transparent 70%)`,
                          filter: "blur(15px)",
                          opacity: pulseOpacity,
                          transform: `scale(${pulseScale})`,
                        }}
                      />
                    )}
                    
                    <Img
                      src={supporter.profileImageUrl}
                      referrerPolicy="no-referrer"
                      style={{
                        width: isRank1 ? 180 : 150,
                        height: isRank1 ? 180 : 150,
                        borderRadius: "50%",
                        border: `${isTop3 ? "5px" : "3px"} solid ${rankColor}`,
                        objectFit: "cover",
                        boxShadow: isTop3 
                          ? `0 0 50px ${rankColor}66`
                          : "0 0 40px rgba(255, 255, 255, 0.4)",
                        zIndex: 2,
                        position: "relative",
                        backgroundColor: "#222" 
                      }}
                    />
                    
                    {isTop3 && (
                      <div style={{
                        position: "absolute",
                        top: -20,
                        left: "50%",
                        transform: "translateX(-50%)",
                        backgroundColor: rankColor,
                        color: "black",
                        padding: "5px 15px",
                        borderRadius: "20px",
                        fontSize: 24,
                        fontWeight: 900,
                        zIndex: 3,
                        boxShadow: "0 5px 15px rgba(0,0,0,0.5)"
                      }}>
                        RANK {i + 1}
                      </div>
                    )}

                    {supporter.loyaltyBadge && (
                      <Img
                        src={supporter.loyaltyBadge.thumbnailUrl}
                        referrerPolicy="no-referrer"
                        style={{
                          position: "absolute",
                          bottom: 0,
                          right: 0,
                          width: isRank1 ? 60 : 50,
                          height: isRank1 ? 60 : 50,
                          borderRadius: "50%",
                          border: "2px solid white",
                          backgroundColor: "black",
                          zIndex: 4
                        }}
                      />
                    )}
                  </div>

                  <div style={{ textAlign: "left" }}>
                    <div
                      style={{
                        fontSize: isRank1 ? 70 : 55,
                        fontWeight: 900,
                        letterSpacing: "5px",
                        color: rankColor,
                        textShadow: isTop3 
                          ? `0 0 20px ${rankColor}44` 
                          : "0 4px 15px rgba(0,0,0,0.8)",
                      }}
                    >
                      {supporter.displayName}
                    </div>
                    {supporter.durationTotal && (
                      <div
                        style={{
                          fontSize: isRank1 ? 35 : 30,
                          opacity: 0.9,
                          marginTop: 5,
                          fontWeight: 700,
                          letterSpacing: "2px",
                          color: isTop3 ? "white" : "rgba(255,255,255,0.7)"
                        }}
                      >
                        🔥 Member for {supporter.durationTotal.amount}{" "}
                        {supporter.durationTotal.timeUnit?.includes("MONTH")
                          ? "months"
                          : "days"}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          <div style={{ height: 1000 }} />
        </div>
      </div>

      {/* End Screen / CTA */}
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          opacity: endScreenOpacity,
          textAlign: "center",
        }}
      >
        <h1 style={{ 
          fontSize: 120, 
          fontWeight: 900, 
          letterSpacing: "20px",
          textShadow: "0 0 50px rgba(255,255,255,0.5)"
        }}>
          THANK YOU
        </h1>
        <p style={{ 
          fontSize: 40, 
          letterSpacing: "10px", 
          marginTop: 20,
          opacity: 0.8 
        }}>
          FOR YOUR AMAZING SUPPORT
        </p>
        <div style={{ 
          width: 300, 
          height: 2, 
          backgroundColor: "white", 
          margin: "50px 0",
          opacity: 0.5 
        }} />
        <p style={{ 
          fontSize: 30, 
          letterSpacing: "5px",
          fontWeight: 600 
        }}>
          SEE YOU IN THE NEXT VIDEO
        </p>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
